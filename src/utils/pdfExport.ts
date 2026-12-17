import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { ASSESSMENT_EXERCISES, AssessmentSubQuestion } from '../data/merchandising';
import { formatFrNumber } from './calculations';

export interface PdfExportParams {
  firstName: string;
  lastName: string;
  studentClass: string;
  dateStr: string;
  totalScore: number;
  responses: Record<string, string>;
  isQuestionCorrect: (q: AssessmentSubQuestion) => boolean;
  getMasteryLabel: (okCount: number) => string;
  exerciseLabels: Record<string, { label: string; theme: string }>;
}

function cleanPdfText(text: string): string {
  return text
    .replace(/\u2194/g, '/')
    .replace(/\u2192/g, '->')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u2014/g, '-')
    .replace(/\u2026/g, '...')
    .replace(/\u00A0/g, ' ');
}

export function generateEvaluationPdf(params: PdfExportParams): void {
  const {
    firstName,
    lastName,
    studentClass,
    dateStr,
    totalScore,
    responses,
    isQuestionCorrect,
    getMasteryLabel,
    exerciseLabels,
  } = params;

  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;

  // Header banner
  doc.setFillColor(35, 25, 85); // #231955
  doc.rect(0, 0, pageWidth, 26, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(15);
  doc.text(cleanPdfText("Évaluation par compétences — La capacité de stockage"), margin, 12);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(
    cleanPdfText(`${firstName.trim()} ${lastName.trim().toUpperCase()} (${studentClass}) - ${dateStr}`),
    margin,
    20
  );

  // Indicative Score Box
  let y = 34;
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(margin, y, contentWidth, 20, 2.5, 2.5, 'FD');

  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text(cleanPdfText(`Note indicative de profil : ${totalScore} / 20`), margin + 4, y + 7.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(71, 85, 105);
  doc.text(
    cleanPdfText(
      "Cette note est donnée uniquement à titre indicatif de profil : dans une évaluation par compétences, le niveau de maîtrise ci-dessous fait foi."
    ),
    margin + 4,
    y + 14.5,
    { maxWidth: contentWidth - 8 }
  );

  y += 28;

  // Section 1 Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(15, 23, 42);
  doc.text(cleanPdfText("Évaluation par compétences"), margin, y);
  y += 3;

  const tableBody = ASSESSMENT_EXERCISES.map((ex) => {
    const okCount = ex.questions.filter(isQuestionCorrect).length;
    const masteryLabel = getMasteryLabel(okCount);
    const label = exerciseLabels[ex.id]?.label ?? ex.titre;
    const qStatuses = ex.questions.map((q) => (isQuestionCorrect(q) ? 'OK' : 'X'));
    return [cleanPdfText(label), ...qStatuses, cleanPdfText(masteryLabel)];
  });

  autoTable(doc, {
    startY: y,
    margin: { left: margin, right: margin },
    head: [[cleanPdfText("L'élève est capable de :"), 'Q1', 'Q2', 'Q3', 'Q4', cleanPdfText('Niveau de maîtrise')]],
    body: tableBody,
    theme: 'grid',
    styles: {
      font: 'helvetica',
      fontSize: 8.5,
      cellPadding: 3,
      lineColor: [226, 232, 240],
      lineWidth: 0.2,
      textColor: [30, 41, 59],
      valign: 'middle',
    },
    headStyles: {
      fillColor: [15, 23, 42],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      halign: 'center',
    },
    columnStyles: {
      0: { halign: 'left', cellWidth: 'auto' },
      1: { halign: 'center', cellWidth: 11 },
      2: { halign: 'center', cellWidth: 11 },
      3: { halign: 'center', cellWidth: 11 },
      4: { halign: 'center', cellWidth: 11 },
      5: { halign: 'center', cellWidth: 40 },
    },
    didParseCell: (data) => {
      if (data.section === 'head' && data.column.index === 0) {
        data.cell.styles.halign = 'left';
      }
      if (data.section === 'body') {
        const raw = String(data.cell.raw ?? '');
        if (data.column.index >= 1 && data.column.index <= 4) {
          data.cell.styles.fontStyle = 'bold';
          if (raw === 'OK') {
            data.cell.styles.textColor = [4, 120, 87];
            data.cell.styles.fillColor = [236, 253, 245];
          } else {
            data.cell.styles.textColor = [190, 18, 60];
            data.cell.styles.fillColor = [255, 241, 242];
          }
        }
        if (data.column.index === 5) {
          data.cell.styles.fontStyle = 'bold';
          if (raw === 'Totalement maîtrisé') {
            data.cell.styles.fillColor = [5, 150, 105];
            data.cell.styles.textColor = [255, 255, 255];
          } else if (raw === 'Correctement maîtrisé') {
            data.cell.styles.fillColor = [209, 250, 229];
            data.cell.styles.textColor = [6, 95, 70];
          } else if (raw === 'Insuffisamment maîtrisé') {
            data.cell.styles.fillColor = [254, 243, 199];
            data.cell.styles.textColor = [146, 64, 14];
          } else {
            data.cell.styles.fillColor = [254, 226, 226];
            data.cell.styles.textColor = [153, 27, 27];
          }
        }
      }
    },
  });

  // Detailed corrections section
  const lastTable = (doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable;
  y = (lastTable?.finalY ?? y + 60) + 10;

  if (y > 255) {
    doc.addPage();
    y = 18;
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(15, 23, 42);
  doc.text(cleanPdfText('Corrigé détaillé des 5 exercices'), margin, y);
  y += 6;

  ASSESSMENT_EXERCISES.forEach((ex) => {
    const exScore = ex.questions.filter(isQuestionCorrect).length;

    if (y > 245) {
      doc.addPage();
      y = 18;
    }

    // Exercise banner
    doc.setFillColor(15, 23, 42);
    doc.roundedRect(margin, y, contentWidth, 9, 1.5, 1.5, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.text(cleanPdfText(`Exercice n°${ex.numero} : ${ex.titre}`), margin + 3, y + 6);
    doc.text(`${exScore} / 4`, pageWidth - margin - 3, y + 6, { align: 'right' });
    y += 12;

    ex.questions.forEach((q, qIdx) => {
      const ok = isQuestionCorrect(q);
      const userVal = (responses[q.id] ?? '').trim() || 'Aucune réponse';

      const questionLine = cleanPdfText(`${qIdx + 1}. ${q.enonce} [${ok ? 'Correct - 1 pt' : 'Incorrect - 0 pt'}]`);
      const answerLine = cleanPdfText(
        `Votre réponse : ${userVal}  |  Réponse attendue : ${formatFrNumber(q.expected)} ${q.unit}`
      );
      const explLine = cleanPdfText(`Correction : ${q.explication}`);

      const qLines = doc.splitTextToSize(questionLine, contentWidth - 6);
      const aLines = doc.splitTextToSize(answerLine, contentWidth - 6);
      const eLines = doc.splitTextToSize(explLine, contentWidth - 6);
      const boxHeight = (qLines.length + aLines.length + eLines.length) * 4.3 + 6;

      if (y + boxHeight > 278) {
        doc.addPage();
        y = 18;
      }

      if (ok) {
        doc.setFillColor(236, 253, 245);
        doc.setDrawColor(167, 243, 208);
      } else {
        doc.setFillColor(255, 241, 242);
        doc.setDrawColor(254, 205, 211);
      }
      doc.roundedRect(margin, y, contentWidth, boxHeight, 1.5, 1.5, 'FD');

      let textY = y + 4.8;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(15, 23, 42);
      doc.text(qLines, margin + 3, textY);
      textY += qLines.length * 4.3;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(ok ? 4 : 190, ok ? 120 : 18, ok ? 87 : 60);
      doc.text(aLines, margin + 3, textY);
      textY += aLines.length * 4.3;

      doc.setTextColor(71, 85, 105);
      doc.text(eLines, margin + 3, textY);

      y += boxHeight + 2.5;
    });

    y += 4;
  });

  // Footer on every page
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(100, 116, 139);
    doc.text(
      cleanPdfText(
        'Réalisé par F. AIGON - Enseignant Éco-Gestion pour les sections de Commerce & de Vente en formation professionnelle'
      ),
      margin,
      290
    );
    doc.text(`Page ${i} / ${totalPages}`, pageWidth - margin, 290, { align: 'right' });
  }

  const safeName = `${lastName.trim()}_${firstName.trim()}`.replace(/[^a-zA-Z0-9_-]+/g, '_') || 'Eleve';
  doc.save(`Evaluation_Capacite_Stockage_${safeName}.pdf`);
}

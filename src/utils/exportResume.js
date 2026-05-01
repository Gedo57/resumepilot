const sanitizeText = (value) => String(value ?? '').replace(/\s+/g, ' ').trim();

const formatDateRange = (startDate, endDate) => [startDate, endDate].filter(Boolean).join(' - ');

const getResumeTitle = (resumeData) => {
  const name = sanitizeText(resumeData?.personal?.fullName) || 'Resume';
  return name.replace(/[^a-z0-9]+/gi, '-').replace(/^-+|-+$/g, '').toLowerCase() || 'resume';
};

const downloadBlob = (blob, fileName) => {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = fileName;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
};

const resumeToPlainText = (resumeData) => {
  const { personal = {}, summary = '', experience = [], education = [], skills = [], projects = [] } = resumeData || {};
  const lines = [];

  lines.push(sanitizeText(personal.fullName) || 'Your Name');
  if (personal.title) lines.push(sanitizeText(personal.title));

  const contact = [personal.email, personal.phone, personal.location, personal.website, personal.linkedin].map(sanitizeText).filter(Boolean);
  if (contact.length) lines.push(contact.join(' | '));

  if (summary) {
    lines.push('', 'SUMMARY', sanitizeText(summary));
  }

  const validExperience = experience.filter((item) => item.role || item.company || item.bullets?.some(Boolean));
  if (validExperience.length) {
    lines.push('', 'EXPERIENCE');
    validExperience.forEach((item) => {
      lines.push([item.role, item.company].map(sanitizeText).filter(Boolean).join(' - ') || 'Experience');
      const meta = [item.location, formatDateRange(item.startDate, item.endDate)].map(sanitizeText).filter(Boolean).join(' | ');
      if (meta) lines.push(meta);
      item.bullets?.filter(Boolean).forEach((bullet) => lines.push(`• ${sanitizeText(bullet)}`));
      lines.push('');
    });
  }

  const validProjects = projects.filter((item) => item.name || item.description || item.stack);
  if (validProjects.length) {
    lines.push('PROJECTS');
    validProjects.forEach((item) => {
      lines.push([item.name, item.stack].map(sanitizeText).filter(Boolean).join(' - ') || 'Project');
      if (item.description) lines.push(sanitizeText(item.description));
      lines.push('');
    });
  }

  const validEducation = education.filter((item) => item.degree || item.school);
  if (validEducation.length) {
    lines.push('EDUCATION');
    validEducation.forEach((item) => {
      lines.push([item.degree, item.school].map(sanitizeText).filter(Boolean).join(' - ') || 'Education');
      const meta = [item.location, formatDateRange(item.startDate, item.endDate)].map(sanitizeText).filter(Boolean).join(' | ');
      if (meta) lines.push(meta);
      lines.push('');
    });
  }

  const validSkills = skills.map(sanitizeText).filter(Boolean);
  if (validSkills.length) {
    lines.push('SKILLS', validSkills.join(', '));
  }

  return lines.join('\n').replace(/\n{3,}/g, '\n\n');
};

const xmlEscape = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const htmlEscape = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const createResumeHtml = (resumeData) => {
  const { personal = {}, summary = '', experience = [], education = [], skills = [], projects = [] } = resumeData || {};
  const section = (title, body) => (body ? `<h2>${htmlEscape(title)}</h2>${body}` : '');
  const paragraph = (value) => (value ? `<p>${htmlEscape(value)}</p>` : '');

  const experienceHtml = experience
    .filter((item) => item.role || item.company || item.bullets?.some(Boolean))
    .map(
      (item) => `
        <div class="entry">
          <h3>${htmlEscape([item.role, item.company].filter(Boolean).join(' — ') || 'Experience')}</h3>
          <p class="meta">${htmlEscape([item.location, formatDateRange(item.startDate, item.endDate)].filter(Boolean).join(' | '))}</p>
          <ul>${(item.bullets || []).filter(Boolean).map((bullet) => `<li>${htmlEscape(bullet)}</li>`).join('')}</ul>
        </div>`
    )
    .join('');

  const projectsHtml = projects
    .filter((item) => item.name || item.description || item.stack)
    .map(
      (item) => `
        <div class="entry">
          <h3>${htmlEscape([item.name, item.stack].filter(Boolean).join(' — ') || 'Project')}</h3>
          ${paragraph(item.description)}
        </div>`
    )
    .join('');

  const educationHtml = education
    .filter((item) => item.degree || item.school)
    .map(
      (item) => `
        <div class="entry">
          <h3>${htmlEscape([item.degree, item.school].filter(Boolean).join(' — ') || 'Education')}</h3>
          <p class="meta">${htmlEscape([item.location, formatDateRange(item.startDate, item.endDate)].filter(Boolean).join(' | '))}</p>
        </div>`
    )
    .join('');

  const skillsHtml = skills.filter(Boolean).length ? `<p>${skills.map(htmlEscape).join(', ')}</p>` : '';

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <title>${htmlEscape(personal.fullName || 'Resume')}</title>
  <style>
    body { font-family: Arial, sans-serif; color: #111827; line-height: 1.5; margin: 40px; }
    h1 { font-size: 30px; margin: 0; }
    h2 { border-bottom: 1px solid #cbd5e1; font-size: 14px; letter-spacing: 2px; margin-top: 28px; padding-bottom: 6px; text-transform: uppercase; }
    h3 { font-size: 14px; margin: 14px 0 4px; }
    p { margin: 4px 0; }
    ul { margin: 8px 0 0 20px; padding: 0; }
    .title { color: #2563eb; font-weight: 700; }
    .contact, .meta { color: #475569; font-size: 12px; }
  </style>
</head>
<body>
  <h1>${htmlEscape(personal.fullName || 'Your Name')}</h1>
  <p class="title">${htmlEscape(personal.title || 'Professional Title')}</p>
  <p class="contact">${htmlEscape([personal.email, personal.phone, personal.location, personal.website, personal.linkedin].filter(Boolean).join(' | '))}</p>
  ${section('Summary', paragraph(summary))}
  ${section('Experience', experienceHtml)}
  ${section('Projects', projectsHtml)}
  ${section('Education', educationHtml)}
  ${section('Skills', skillsHtml)}
</body>
</html>`;
};

const encodeUtf8 = (value) => new TextEncoder().encode(value);

const makeCrcTable = () => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
};

const crcTable = makeCrcTable();
const crc32 = (bytes) => {
  let crc = 0xffffffff;
  bytes.forEach((byte) => {
    crc = crcTable[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  });
  return (crc ^ 0xffffffff) >>> 0;
};

const pushUint16 = (array, value) => {
  array.push(value & 0xff, (value >>> 8) & 0xff);
};

const pushUint32 = (array, value) => {
  array.push(value & 0xff, (value >>> 8) & 0xff, (value >>> 16) & 0xff, (value >>> 24) & 0xff);
};

const createZip = (entries) => {
  const fileData = [];
  const centralDirectory = [];
  let offset = 0;

  entries.forEach(({ name, content }) => {
    const nameBytes = encodeUtf8(name);
    const contentBytes = typeof content === 'string' ? encodeUtf8(content) : content;
    const crc = crc32(contentBytes);
    const localHeader = [];

    pushUint32(localHeader, 0x04034b50);
    pushUint16(localHeader, 20);
    pushUint16(localHeader, 0);
    pushUint16(localHeader, 0);
    pushUint16(localHeader, 0);
    pushUint16(localHeader, 0);
    pushUint32(localHeader, crc);
    pushUint32(localHeader, contentBytes.length);
    pushUint32(localHeader, contentBytes.length);
    pushUint16(localHeader, nameBytes.length);
    pushUint16(localHeader, 0);

    fileData.push(new Uint8Array(localHeader), nameBytes, contentBytes);

    const centralHeader = [];
    pushUint32(centralHeader, 0x02014b50);
    pushUint16(centralHeader, 20);
    pushUint16(centralHeader, 20);
    pushUint16(centralHeader, 0);
    pushUint16(centralHeader, 0);
    pushUint16(centralHeader, 0);
    pushUint16(centralHeader, 0);
    pushUint32(centralHeader, crc);
    pushUint32(centralHeader, contentBytes.length);
    pushUint32(centralHeader, contentBytes.length);
    pushUint16(centralHeader, nameBytes.length);
    pushUint16(centralHeader, 0);
    pushUint16(centralHeader, 0);
    pushUint16(centralHeader, 0);
    pushUint16(centralHeader, 0);
    pushUint32(centralHeader, 0);
    pushUint32(centralHeader, offset);

    centralDirectory.push(new Uint8Array(centralHeader), nameBytes);
    offset += localHeader.length + nameBytes.length + contentBytes.length;
  });

  const centralDirectorySize = centralDirectory.reduce((size, item) => size + item.length, 0);
  const end = [];
  pushUint32(end, 0x06054b50);
  pushUint16(end, 0);
  pushUint16(end, 0);
  pushUint16(end, entries.length);
  pushUint16(end, entries.length);
  pushUint32(end, centralDirectorySize);
  pushUint32(end, offset);
  pushUint16(end, 0);

  return new Blob([...fileData, ...centralDirectory, new Uint8Array(end)], {
    type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  });
};

const createDocxBlob = (resumeData) => {
  const text = resumeToPlainText(resumeData);
  const paragraphs = text
    .split('\n')
    .map((line) => `<w:p><w:r><w:t xml:space="preserve">${xmlEscape(line)}</w:t></w:r></w:p>`)
    .join('');

  const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${paragraphs}<w:sectPr><w:pgSz w:w="12240" w:h="15840"/><w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440"/></w:sectPr></w:body></w:document>`;

  return createZip([
    {
      name: '[Content_Types].xml',
      content: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>`,
    },
    {
      name: '_rels/.rels',
      content: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`,
    },
    { name: 'word/document.xml', content: documentXml },
  ]);
};

const pdfEscape = (value) => String(value ?? '').replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');

const chunkLines = (text, maxLength = 88) => {
  const wrapped = [];
  text.split('\n').forEach((line) => {
    if (!line) {
      wrapped.push('');
      return;
    }

    const words = line.split(' ');
    let current = '';
    words.forEach((word) => {
      if (`${current} ${word}`.trim().length > maxLength) {
        wrapped.push(current);
        current = word;
      } else {
        current = `${current} ${word}`.trim();
      }
    });
    if (current) wrapped.push(current);
  });
  return wrapped;
};

const createPdfBlob = (resumeData) => {
  const lines = chunkLines(resumeToPlainText(resumeData));
  const pages = [];
  const linesPerPage = 45;

  for (let i = 0; i < lines.length; i += linesPerPage) pages.push(lines.slice(i, i + linesPerPage));
  if (!pages.length) pages.push(['Resume']);

  const objects = [''];
  const pageObjectNumbers = [];
  const contentObjectNumbers = [];

  pages.forEach((pageLines) => {
    const stream = ['BT', '/F1 10 Tf', '50 780 Td', '14 TL'];
    pageLines.forEach((line, index) => {
      if (index === 0) stream.push(`(${pdfEscape(line)}) Tj`);
      else stream.push(`T* (${pdfEscape(line)}) Tj`);
    });
    stream.push('ET');
    const content = stream.join('\n');
    const contentNumber = objects.length;
    objects.push(`<< /Length ${content.length} >>\nstream\n${content}\nendstream`);
    const pageNumber = objects.length;
    objects.push('');
    contentObjectNumbers.push(contentNumber);
    pageObjectNumbers.push(pageNumber);
  });

  const pagesObjectNumber = objects.length;
  objects.push(`<< /Type /Pages /Kids [${pageObjectNumbers.map((number) => `${number} 0 R`).join(' ')}] /Count ${pageObjectNumbers.length} >>`);

  const fontObjectNumber = objects.length;
  objects.push('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');

  pageObjectNumbers.forEach((pageNumber, index) => {
    objects[pageNumber] = `<< /Type /Page /Parent ${pagesObjectNumber} 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 ${fontObjectNumber} 0 R >> >> /Contents ${contentObjectNumbers[index]} 0 R >>`;
  });

  const catalogObjectNumber = objects.length;
  objects.push(`<< /Type /Catalog /Pages ${pagesObjectNumber} 0 R >>`);

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  for (let i = 1; i < objects.length; i += 1) {
    offsets[i] = pdf.length;
    pdf += `${i} 0 obj\n${objects[i]}\nendobj\n`;
  }

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length}\n0000000000 65535 f \n`;
  for (let i = 1; i < objects.length; i += 1) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length} /Root ${catalogObjectNumber} 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
};

export const exportResume = (resumeData, format) => {
  const baseName = getResumeTitle(resumeData);

  if (format === 'pdf') {
    downloadBlob(createPdfBlob(resumeData), `${baseName}.pdf`);
    return;
  }

  if (format === 'docx') {
    downloadBlob(createDocxBlob(resumeData), `${baseName}.docx`);
    return;
  }

  if (format === 'doc') {
    const html = createResumeHtml(resumeData);
    downloadBlob(new Blob([html], { type: 'application/msword;charset=utf-8' }), `${baseName}.doc`);
    return;
  }

  throw new Error(`Unsupported export format: ${format}`);
};

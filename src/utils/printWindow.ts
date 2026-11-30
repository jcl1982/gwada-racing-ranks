
export const createPrintWindow = (
  element: HTMLElement,
  title: string,
  styles: string,
  isUnicodeOptimized = false
): Window | null => {
  const printWindow = window.open('', '_blank');
  if (!printWindow) {
    console.error('Unable to open print window');
    return null;
  }

  const doc = printWindow.document;
  doc.documentElement.lang = 'fr';
  doc.head.replaceChildren();
  doc.body.replaceChildren();

  const charsetMeta = doc.createElement('meta');
  charsetMeta.setAttribute('charset', 'UTF-8');
  doc.head.appendChild(charsetMeta);

  const viewportMeta = doc.createElement('meta');
  viewportMeta.name = 'viewport';
  viewportMeta.content = 'width=device-width, initial-scale=1.0';
  doc.head.appendChild(viewportMeta);

  // Utiliser l'API DOM pour le titre évite toute injection HTML/script
  doc.title = title;

  // Copier les feuilles de style de la page principale
  document.querySelectorAll('style, link[rel="stylesheet"]').forEach((styleNode) => {
    doc.head.appendChild(doc.importNode(styleNode, true));
  });

  const customStyle = doc.createElement('style');
  customStyle.textContent = styles;
  doc.head.appendChild(customStyle);

  if (isUnicodeOptimized) {
    doc.body.classList.add('unicode-text');
  }

  const clonedElement = doc.importNode(element, true);
  clonedElement.querySelectorAll('script').forEach((script) => script.remove());
  doc.body.appendChild(clonedElement);

  return printWindow;
};

export const executePrint = (printWindow: Window) => {
  const triggerPrint = () => {
    printWindow.print();
    printWindow.close();
  };

  if (printWindow.document.readyState === 'complete') {
    setTimeout(triggerPrint, 100);
  } else {
    printWindow.addEventListener('load', triggerPrint, { once: true });
  }
};

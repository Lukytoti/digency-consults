(() => {
  const link = document.querySelector('.email-address');
  const button = document.querySelector('.copy-email');
  const feedback = document.querySelector('.copy-feedback');
  if (!link || !button || !feedback) return;
  button.hidden = false;
  button.addEventListener('click', async () => {
    feedback.textContent = '';
    try {
      await navigator.clipboard.writeText(link.textContent.trim());
      feedback.textContent = 'Email address copied.';
    } catch {
      const selection = window.getSelection();
      if (selection) {
        const range = document.createRange();
        range.selectNodeContents(link);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      feedback.textContent = 'Select and copy the address above.';
    }
  });
})();

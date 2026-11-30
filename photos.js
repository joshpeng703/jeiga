// Makes the Photos "file browser" work:
// click once to select, double-click (or one tap on a phone) to open, Esc or the dot to close.
const files = document.querySelectorAll('.file');
const preview = document.querySelector('.preview');
const previewImg = preview.querySelector('.preview-img');
const previewName = preview.querySelector('.preview-name');
const isTouch = window.matchMedia('(pointer: coarse)').matches;

function openPhoto(file) {
  previewImg.src = file.dataset.src;
  previewImg.alt = file.dataset.alt || '';
  previewName.textContent = file.dataset.name;
  preview.showModal();
}

files.forEach(function (file) {
  file.addEventListener('click', function () {
    files.forEach(function (f) { f.classList.remove('selected'); });
    file.classList.add('selected');
    if (isTouch) openPhoto(file);
  });
  file.addEventListener('dblclick', function () { openPhoto(file); });
  file.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); openPhoto(file); }
  });
});

preview.querySelector('.close-dot').addEventListener('click', function () { preview.close(); });
// Clicking the dark area outside the window also closes it
preview.addEventListener('click', function (e) { if (e.target === preview) preview.close(); });

if (isTouch) document.querySelector('.finder-hint').textContent = 'Tap a photo to open it.';

// Photos page: a folder on a "desktop" that opens a Finder-style window.
// Click once = select. Double-click (or one tap on a phone/tablet) = open.
const isTouch = window.matchMedia('(pointer: coarse)').matches;
const desk = document.querySelector('.desk');
const folder = document.querySelector('.desk-folder');
const finder = document.querySelector('.finder');
const files = document.querySelectorAll('.file');
const preview = document.querySelector('.preview');
const previewImg = preview.querySelector('.preview-img');
const previewName = preview.querySelector('.preview-name');

// Makes an icon selectable on click and openable on double-click / tap / Enter
function makeIcon(el, group, open) {
  el.addEventListener('click', function () {
    group.forEach(function (g) { g.classList.remove('selected'); });
    el.classList.add('selected');
    if (isTouch) open();
  });
  el.addEventListener('dblclick', open);
  el.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); open(); }
  });
}

function openFolder() {
  desk.hidden = true;
  finder.hidden = false;
  folder.classList.remove('selected');
}
function closeFolder() {
  finder.hidden = true;
  desk.hidden = false;
  files.forEach(function (f) { f.classList.remove('selected'); });
  folder.focus();
}
function openPhoto(file) {
  previewImg.src = file.dataset.src;
  previewImg.alt = file.dataset.alt || '';
  previewName.textContent = file.dataset.name;
  preview.showModal();
}

makeIcon(folder, [folder], openFolder);
files.forEach(function (file) {
  makeIcon(file, files, function () { openPhoto(file); });
});

// Clicking empty space in the window deselects, like on a Mac
document.querySelector('.files').addEventListener('click', function (e) {
  if (e.target === e.currentTarget) files.forEach(function (f) { f.classList.remove('selected'); });
});

document.querySelectorAll('.js-close').forEach(function (b) { b.addEventListener('click', closeFolder); });
preview.querySelector('.js-preview-close').addEventListener('click', function () { preview.close(); });
preview.addEventListener('click', function (e) { if (e.target === preview) preview.close(); });

if (isTouch) document.querySelector('.desk-hint').textContent = 'Tap the folder to open it.';

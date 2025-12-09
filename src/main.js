const bookmarkInput = document.getElementById("bookmarkInput");
const addBookmarkBtn = document.getElementById("addBookmarkBtn");
const bookmarkList = document.getElementById("bookmarkList");

const STORAGE_KEY = "bookmarks";

let bookmarks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

function saveBookmarks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks));
}

function isValidURL(string) {
  try {
    new URL(string);
    return true;
  } catch (_) {
    return false;
  }
}

function displayBookmarks() {
  bookmarkList.innerHTML = "";

  if (bookmarks.length === 0) {
    const emptyMessage = document.createElement("li");
    emptyMessage.textContent = "Нет закладок. Добавьте первую!";
    emptyMessage.style.textAlign = "center";
    emptyMessage.style.color = "#666";
    emptyMessage.style.fontStyle = "italic";
    bookmarkList.appendChild(emptyMessage);
    return;
  }

  bookmarks.forEach((bookmark, index) => {
    const li = document.createElement("li");
    const link = document.createElement("a");
    link.href = bookmark.url;
    link.textContent = bookmark.title || bookmark.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    const buttonsContainer = document.createElement("div");
    buttonsContainer.style.display = "flex";
    buttonsContainer.style.gap = "5px";

    const editBtn = document.createElement("button");
    editBtn.textContent = "✏️";
    editBtn.title = "Редактировать";
    editBtn.style.backgroundColor = "#ffc107";
    editBtn.style.color = "#000";
    editBtn.style.border = "none";
    editBtn.style.borderRadius = "4px";
    editBtn.style.padding = "5px 10px";
    editBtn.style.cursor = "pointer";
    editBtn.style.fontSize = "14px";

    editBtn.addEventListener("click", () => editBookmark(index));

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑️";
    deleteBtn.title = "Удалить";
    deleteBtn.className = "delete";
    deleteBtn.style.backgroundColor = "#dc3545";
    deleteBtn.style.color = "white";
    deleteBtn.style.border = "none";
    deleteBtn.style.borderRadius = "4px";
    deleteBtn.style.padding = "5px 10px";
    deleteBtn.style.cursor = "pointer";
    deleteBtn.style.fontSize = "14px";

    deleteBtn.addEventListener("click", () => deleteBookmark(index));

    buttonsContainer.appendChild(editBtn);
    buttonsContainer.appendChild(deleteBtn);

    li.appendChild(link);
    li.appendChild(buttonsContainer);
    bookmarkList.appendChild(li);
  });
}

function addBookmark() {
  const url = bookmarkInput.value.trim();

  if (!url) {
    alert("Пожалуйста, введите URL");
    return;
  }

  if (!isValidURL(url)) {
    const correctedUrl = url.startsWith("http") ? url : `https://${url}`;

    if (!isValidURL(correctedUrl)) {
      alert(
        "Пожалуйста, введите корректный URL (например: https://example.com)"
      );
      return;
    }

    bookmarks.push({ url: correctedUrl, title: correctedUrl });
  } else {
    bookmarks.push({ url, title: url });
  }

  saveBookmarks();
  displayBookmarks();

  bookmarkInput.value = "";
  bookmarkInput.focus();
}

function deleteBookmark(index) {
  if (confirm("Вы уверены, что хотите удалить эту закладку?")) {
    bookmarks.splice(index, 1);
    saveBookmarks();
    displayBookmarks();
  }
}

function editBookmark(index) {
  const bookmark = bookmarks[index];

  const newUrl = prompt("Введите новый URL:", bookmark.url);

  if (newUrl === null) return;

  const trimmedUrl = newUrl.trim();

  if (!trimmedUrl) {
    alert("URL не может быть пустым");
    return;
  }

  if (!isValidURL(trimmedUrl)) {
    const correctedUrl = trimmedUrl.startsWith("http")
      ? trimmedUrl
      : `https://${trimmedUrl}`;

    if (!isValidURL(correctedUrl)) {
      alert("Пожалуйста, введите корректный URL");
      return;
    }

    bookmark.url = correctedUrl;
    bookmark.title = correctedUrl;
  } else {
    bookmark.url = trimmedUrl;
    bookmark.title = trimmedUrl;
  }

  const newTitle = prompt(
    "Введите новое название (оставьте пустым для использования URL):",
    bookmark.title !== bookmark.url ? bookmark.title : ""
  );

  if (newTitle !== null) {
    bookmark.title = newTitle.trim() || bookmark.url;
  }

  saveBookmarks();
  displayBookmarks();
}

function handleKeyPress(event) {
  if (event.key === "Enter") {
    addBookmark();
  }
}

addBookmarkBtn.addEventListener("click", addBookmark);
bookmarkInput.addEventListener("keypress", handleKeyPress);

document.addEventListener("DOMContentLoaded", () => {
  displayBookmarks();

  bookmarkInput.focus();
});

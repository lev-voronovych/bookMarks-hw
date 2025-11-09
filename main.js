const input = document.getElementById("bookmarkInput");
const addBtn = document.getElementById("addBookmarkBtn");
const list = document.getElementById("bookmarkList");

let bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];

function LoadBookmarks() {
  list.innerHTML = "";
  bookmarks.forEach((url, i) => {
    const li = document.createElement("li");
    li.innerHTML = `<a href="${url}" target="_blank">${url}</a>
                      <button class="delete">Видалити</button>`;
    li.querySelector(".delete").onclick = () => {
      bookmarks.splice(i, 1);
      localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
      LoadBookmarks();
    };
    list.appendChild(li);
  });
}

addBtn.onclick = () => {
  const url = input.value.trim();
  if (!url) return;
  bookmarks.push(url);
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  input.value = "";
  LoadBookmarks();
};

LoadBookmarks();

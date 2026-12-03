function sortPosts() {
  fetch('https://jsonplaceholder.typicode.com/posts')
    .then((response) => response.json())
    .then((list) => {
      list.sort((a, b) => b.title.length - a.title.length);
      list.forEach((element) => console.log(element));
    });
}

function sortComments() {
  fetch('https://jsonplaceholder.typicode.com/comments')
    .then((response) => response.json())
    .then((list) => {
      list.sort((a, b) => a.name.localeCompare(b.name));
      list.forEach((element) => console.log(element));
    });
}

function allocData() {
  fetch('https://jsonplaceholder.typicode.com/users')
    .then((response) => response.json())
    .then((users) =>
      users.map((user) => ({
        id: user.id,
        name: user.name,
        username: user.username,
        email: user.email,
        phone: user.phone,
      }))
    )
    .then((users) => users.forEach((element) => console.log(element)));
}

function falsyMargin() {
  fetch('https://jsonplaceholder.typicode.com/todos')
    .then((response) => response.json())
    .then((data) => data.filter((item) => !item.completed))
    .then((data) => data.forEach((element) => console.log(element)));
}

async function sortPostsA() {
  const response = await fetch('https://jsonplaceholder.typicode.com/posts');
  const posts = await response.json();
  posts.sort((a, b) => b.title.length - a.title.length);
  posts.forEach((element) => console.log(element));
}

async function sortCommentsA() {
  const response = await fetch('https://jsonplaceholder.typicode.com/comments');
  const comments = await response.json();
  comments.sort((a, b) => a.name.localeCompare(b.name));
  comments.forEach((element) => console.log(element));
}

async function allocDataA() {
  const response = await fetch('https://jsonplaceholder.typicode.com/users');
  const users = await response.json();
  const newUsers = users.map((user) => ({
    id: user.id,
    name: user.name,
    username: user.username,
    email: user.email,
    phone: user.phone,
  }));
  newUsers.forEach((element) => console.log(element));
}

async function falsyMarginA() {
  const response = await fetch('https://jsonplaceholder.typicode.com/todos');
  const list = await response.json();
  const todos = list.filter((item) => !item.completed);
  todos.forEach((element) => console.log(element));
}


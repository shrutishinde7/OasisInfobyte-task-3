const pendingList = document.getElementById('pendingList');
const completedList = document.getElementById('completedList');
const newTaskText = document.getElementById('newTaskText');
const addBtn = document.getElementById('addBtn');

let tasks = [];

addBtn.addEventListener('click', () => {
  const text = newTaskText.value.trim();
  if (!text) return;
  const task = { id: Date.now(), text, addedAt: new Date(), completedAt: null };
  tasks.push(task);
  newTaskText.value = '';
  render();
});

function render() {
  pendingList.innerHTML = '';
  completedList.innerHTML = '';

  tasks.forEach(task => {
    const li = document.createElement('li');
    const span = document.createElement('span');
    span.textContent = task.text;

    if (task.completedAt) {
      li.classList.add('completed');
      completedList.appendChild(li);
    } else {
      const compBtn = document.createElement('button');
      compBtn.textContent = '✓';
      compBtn.className = 'complete';
      compBtn.onclick = () => { task.completedAt = new Date(); render(); };
      li.appendChild(compBtn);
      pendingList.appendChild(li);
    }

    li.appendChild(span);

    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.className = 'edit';
    editBtn.onclick = () => {
      const newText = prompt('Edit task:', task.text);
      if (newText !== null) task.text = newText.trim();
      render();
    };
    li.appendChild(editBtn);

    const delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';
    delBtn.className = 'delete';
    delBtn.onclick = () => {
      tasks = tasks.filter(t => t.id !== task.id);
      render();
    };
    li.appendChild(delBtn);

    if (task.completedAt) {
      const date = document.createElement('div');
      date.style.fontSize = '0.8rem';
      date.style.color = '#666';
      date.textContent = 'Done: ' + task.completedAt.toLocaleString();
      li.appendChild(date);
    } else {
      const date = document.createElement('div');
      date.style.fontSize = '0.8rem';
      date.style.color = '#666';
      date.textContent = 'Added: ' + task.addedAt.toLocaleString();
      li.appendChild(date);
    }
  });
}

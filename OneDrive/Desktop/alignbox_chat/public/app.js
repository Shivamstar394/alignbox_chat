// public/app.js
const socket = io();

const chatArea = document.getElementById('chatArea');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');
const anonToggle = document.getElementById('anonToggle');
const nameInput = document.getElementById('nameInput');
const appearanceLabel = document.getElementById('appearanceLabel');

function formatTime(dtStr){
  const d = new Date(dtStr);
  return d.toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'});
}

function addMessage(msg){
  // msg: { id, sender_name, is_anonymous, content, created_at }
  const isMe = (msg.sender_name === 'You') || false;
  const container = document.createElement('div');
  container.className = 'msg' + (isMe ? ' me' : '');
  const avatar = document.createElement('div');
  avatar.className = 'avatar-small';
  avatar.style.background = msg.is_anonymous ? '#eee' : `url('https://picsum.photos/seed/${encodeURIComponent(msg.sender_name)}/80') center/cover`;
  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  // line break handling
  bubble.innerHTML = `<strong>${msg.is_anonymous ? 'Anonymous' : (msg.sender_name || 'User')}</strong><div style="margin-top:6px">${escapeHtml(msg.content)}</div><div class="meta">${formatTime(msg.created_at)}</div>`;
  if (isMe) {
    // style differently for me
    bubble.innerHTML = `<div style="margin-top:2px">${escapeHtml(msg.content)}</div><div class="meta">${formatTime(msg.created_at)}</div>`;
  } else {
    container.appendChild(avatar);
  }
  container.appendChild(bubble);
  chatArea.appendChild(container);
  chatArea.scrollTop = chatArea.scrollHeight;
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.innerText = text;
  return div.innerHTML.replace(/\n/g, '<br/>');
}

async function loadHistory(){
  try{
    const res = await fetch('/api/messages');
    const data = await res.json();
    chatArea.innerHTML = '';
    data.forEach(addMessage);
  }catch(err){
    console.error(err);
  }
}

sendBtn.addEventListener('click', () => {
  sendMessage();
});
messageInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});

function currentSender(){
  const isAnonymous = anonToggle.checked;
  return {
    sender_name: isAnonymous ? 'Anonymous' : (nameInput.value.trim() || 'You'),
    is_anonymous: isAnonymous ? 1 : 0
  };
}

function sendMessage(){
  const text = messageInput.value.trim();
  if (!text) return;
  const sender = currentSender();
  const payload = {
    sender_name: sender.sender_name,
    is_anonymous: sender.is_anonymous,
    content: text
  };
  // emit via socket
  socket.emit('sendMessage', payload);
  // for immediate UX, you may render a local "me" bubble (optional)
  messageInput.value = '';
  if (!anonToggle.checked) {
    nameInput.value = sender.sender_name; // keep name
  }
}

anonToggle.addEventListener('change', () => {
  appearanceLabel.innerText = anonToggle.checked ? 'Anonymous' : (nameInput.value.trim() || 'You');
});

// socket listeners
socket.on('connect', () => {
  console.log('connected to socket');
});

socket.on('message', (msg) => {
  addMessage(msg);
});

socket.on('error', (e) => console.error('socket error', e));

loadHistory();

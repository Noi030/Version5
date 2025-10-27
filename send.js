


// send.js
export function send(method, randomData, goHome, resetGame) {
  document.getElementById('break-sound').play().catch(e => {
    console.log('音效播放失敗:', e);
  });

  const successRate = 0.7;
  if (Math.random() < successRate) {
    const msg = randomData.message[Math.floor(Math.random() * randomData.message.length)];
    if (confirm(`已經送到祂那裡。祂說: ${msg}\n是否回到首頁？`)) {
      goHome();
    } else {
      resetGame();
    }
  } else {
    let eventMsg = '';
    if (method === 'river') eventMsg = '水流湍急，瓶子被岩石弄破了';
    else if (method === 'cloud') eventMsg = '遇到颱風，瓶子沒送到';
    else if (method === 'sling') eventMsg = '射到小鳥了...';
    alert(`瓶子破掉! ${eventMsg} 重新蒐集。`);
    resetGame();
  }
}

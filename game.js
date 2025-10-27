let pointsCollected = 0;
    const totalPointsNeeded = 10;
    const lightPoints = [];
    let gameContainer = document.getElementById('light-background');

    function startGame() {
      // 清空現有光點
      lightPoints.forEach(info => {
        clearInterval(info.interval);
        if (info.element.parentNode) {
          info.element.remove();
        }
      });
      lightPoints.length = 0;
      pointsCollected = 0;
      document.getElementById('bottle').innerText = '0/' + totalPointsNeeded;

      // 建立光點
      for (let i = 0; i < totalPointsNeeded; i++) {
        createLightPoint(gameContainer);
      }
    }

    function createLightPoint(container) {
      const point = document.createElement('div');
      point.className = 'light-point';

      const screenWidth = window.innerWidth;
      const screenHeight = window.innerHeight;

      let left = Math.random() * (screenWidth - 40);
      let top = Math.random() * (screenHeight - 40);

      point.style.left = `${left}px`;
      point.style.top = `${top}px`;

      const moveInterval = setInterval(() => {
        if (!point.parentNode) {
          clearInterval(moveInterval);
          return;
        }

        let currentLeft = parseFloat(point.style.left) + (Math.random() - 0.5) * 10;
        let currentTop = parseFloat(point.style.top) + (Math.random() - 0.5) * 10;

        currentLeft = Math.max(0, Math.min(window.innerWidth - 20, currentLeft));
        currentTop = Math.max(0, Math.min(window.innerHeight - 20, currentTop));

        point.style.left = currentLeft + 'px';
        point.style.top = currentTop + 'px';
      }, 300);

      function catchPoint(e) {
        e.preventDefault();
        if (!point.parentNode) return;

        point.remove();
        clearInterval(moveInterval);

        const index = lightPoints.findIndex(info => info.element === point);
        if (index > -1) {
          lightPoints.splice(index, 1);
        }

        pointsCollected++;
        document.getElementById('bottle').innerText = pointsCollected + '/' + totalPointsNeeded;
      }

      point.addEventListener('click', catchPoint);
      point.addEventListener('touchstart', catchPoint);

      container.appendChild(point);
      lightPoints.push({ element: point, interval: moveInterval });
    }


    // 自動開始遊戲
    startGame();
    
    document.getElementById('send-btn').addEventListener('click', () => {
  if (pointsCollected >= totalPointsNeeded) {
    window.location.href = 'send.html';
  } else {
    alert('光點還沒收集完喔！');
  }
});



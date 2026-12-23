'use strict';

function showNotification(message, className) {
  const notification = document.createElement('div');

  notification.dataset.qa = 'notification';
  notification.classList.add(className);
  notification.textContent = message;

  document.body.append(notification);
}

const firstPromise = new Promise((resolve, reject) => {
  const handleLeftClick = (e) => {
    if (e.button === 0) {
      clearTimeout(timerId);
      document.removeEventListener('click', handleLeftClick);
      resolve('First promise was resolved');
    }
  };

  const timerId = setTimeout(() => {
    document.removeEventListener('click', handleLeftClick);
    reject(new Error('First promise was rejected'));
  }, 3000);

  document.addEventListener('click', handleLeftClick);
});

const secondPromise = new Promise((resolve) => {
  const cleanup = () => {
    document.removeEventListener('click', handleClick);
    document.removeEventListener('contextmenu', handleContextMenu);
  };

  const handleClick = (e) => {
    if (e.button === 0) {
      cleanup();
      resolve('Second promise was resolved');
    }
  };

  const handleContextMenu = (e) => {
    if (e.button === 2) {
      e.preventDefault();
      cleanup();
      resolve('Second promise was resolved');
    }
  };

  document.addEventListener('click', handleClick);
  document.addEventListener('contextmenu', handleContextMenu);
});

const thirdPromise = new Promise((resolve) => {
  let hasLeftClick = false;
  let hasRightClick = false;

  const checkDone = () => {
    if (hasLeftClick && hasRightClick) {
      document.removeEventListener('click', handleLeftClick);
      document.removeEventListener('contextmenu', handleRightClick);
      resolve('Third promise was resolved');
    }
  };

  const handleLeftClick = (e) => {
    if (e.button === 0) {
      hasLeftClick = true;
      checkDone();
    }
  };

  const handleRightClick = (e) => {
    if (e.button === 2) {
      e.preventDefault();
      hasRightClick = true;
      checkDone();
    }
  };

  document.addEventListener('click', handleLeftClick);
  document.addEventListener('contextmenu', handleRightClick);
});

firstPromise.then(
  (message) => showNotification(message, 'success'),
  (error) => showNotification(error.message || error, 'error'),
);

secondPromise.then(
  (message) => showNotification(message, 'success'),
  (error) => showNotification(error.message || error, 'error'),
);

thirdPromise.then(
  (message) => showNotification(message, 'success'),
  (error) => showNotification(error.message || error, 'error'),
);

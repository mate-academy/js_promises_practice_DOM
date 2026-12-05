'use strict';

function showNotification(message, className) {
  const notification = document.createElement('div');

  notification.dataset.qa = 'notification';
  notification.classList.add(className);

  notification.textContent =
    message instanceof Error ? message.message : message;

  document.body.append(notification);
}

function showSuccess(message) {
  showNotification(message, 'success');
}

function showError(error) {
  showNotification(error, 'error');
}

// First promise
const firstPromise = new Promise((resolve, reject) => {
  const timeoutId = setTimeout(() => {
    document.removeEventListener('click', handleLeftClick);
    reject(new Error('First promise was rejected'));
  }, 3000);

  function handleLeftClick(clickEvent) {
    if (clickEvent.button !== 0) {
      return;
    }

    clearTimeout(timeoutId);
    document.removeEventListener('click', handleLeftClick);

    resolve('First promise was resolved');
  }

  document.addEventListener('click', handleLeftClick);
});

// Second promise
const secondPromise = new Promise((resolve) => {
  function cleanup() {
    document.removeEventListener('click', handleLeftClick);
    document.removeEventListener('contextmenu', handleRightClick);
  }

  function handleLeftClick(clickEvent) {
    if (clickEvent.button !== 0) {
      return;
    }

    cleanup();
    resolve('Second promise was resolved');
  }

  function handleRightClick(contextMenuEvent) {
    contextMenuEvent.preventDefault();

    cleanup();
    resolve('Second promise was resolved');
  }

  document.addEventListener('click', handleLeftClick);
  document.addEventListener('contextmenu', handleRightClick);
});

// Third promise
const thirdPromise = new Promise((resolve) => {
  let leftClicked = false;
  let rightClicked = false;

  function cleanup() {
    document.removeEventListener('click', handleLeftClick);
    document.removeEventListener('contextmenu', handleRightClick);
  }

  function checkClicks() {
    if (leftClicked && rightClicked) {
      cleanup();
      resolve('Third promise was resolved');
    }
  }

  function handleLeftClick(clickEvent) {
    if (clickEvent.button !== 0) {
      return;
    }

    leftClicked = true;
    checkClicks();
  }

  function handleRightClick(contextMenuEvent) {
    contextMenuEvent.preventDefault();

    rightClicked = true;
    checkClicks();
  }

  document.addEventListener('click', handleLeftClick);
  document.addEventListener('contextmenu', handleRightClick);
});

// Promise handlers
firstPromise.then(showSuccess, showError);
secondPromise.then(showSuccess, showError);
thirdPromise.then(showSuccess, showError);

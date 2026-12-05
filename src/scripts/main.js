'use strict';

const firstPromise = new Promise((resolve, reject) => {
  document.addEventListener('click', () => {
    resolve('First promise was resolved');
  });

  setTimeout(() => {
    reject(new Error('First promise was rejected'));
  }, 3000);
});

const secondPromise = new Promise((resolve) => {
  ['click', 'contextmenu'].forEach((eventType) => {
    document.addEventListener(eventType, (el) => {
      el.preventDefault();
      resolve('Second promise was resolved');
    });
  });
});

const thirdPromise = new Promise((resolve) => {
  let leftClick = false;
  let rightClick = false;

  const checkBoth = () => {
    if (leftClick === true && rightClick === true) {
      resolve('Third promise was resolved');
    }
  };

  document.addEventListener('click', () => {
    leftClick = true;
    checkBoth();
  });

  document.addEventListener('contextmenu', () => {
    rightClick = true;
    checkBoth();
  });
});

firstPromise
  .then((message) => {
    showMessage(message, 'success');
  })
  .catch((error) => {
    showMessage(error.message, 'error');
  });

secondPromise
  .then((message) => {
    showMessage(message, 'success');
  })
  .catch((error) => {
    showMessage(error.message, 'error');
  });

thirdPromise
  .then((message) => {
    showMessage(message, 'success');
  })
  .catch((error) => {
    showMessage(error.message, 'error');
  });

function showMessage(message, type) {
  const notification = document.createElement('div');

  notification.dataset.qa = 'notification';
  notification.classList.add(type);
  notification.textContent = message;

  document.body.append(notification);
}

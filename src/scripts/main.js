'use strict';

const showNotification = (text, isError = false) => {
  const notification = document.createElement('div');

  notification.dataset.qa = 'notification';
  notification.className = isError ? 'error' : 'success';
  notification.textContent = text;

  document.body.append(notification);
};

const firstPromise = new Promise((resolve, reject) => {
  const timerId = setTimeout(() => {
    reject(new Error('First promise was rejected in 3 seconds if not clicked'));
  }, 3000);

  document.addEventListener('click', () => {
    clearTimeout(timerId);
    resolve('First promise was resolved on a left click in the document');
  });
});

const secondPromise = new Promise((resolve) => {
  const handleResolve = () => {
    resolve('Second promise was resolved');
  };

  document.addEventListener('click', handleResolve);
  document.addEventListener('contextmenu', handleResolve);
});

const thirdPromise = new Promise((resolve) => {
  let isLeftClicked = false;
  let isRightClicked = false;

  const checkBothClicks = () => {
    if (isLeftClicked && isRightClicked) {
      resolve(
        'Third promise was resolved only after both left and right' +
          'clicks happened',
      );
    }
  };

  document.addEventListener('click', () => {
    isLeftClicked = true;
    checkBothClicks();
  });

  document.addEventListener('contextmenu', () => {
    isRightClicked = true;
    checkBothClicks();
  });
});

[firstPromise, secondPromise, thirdPromise].forEach((promise) => {
  promise.then(
    (message) => showNotification(message, false),
    (error) => showNotification(error.message, true),
  );
});

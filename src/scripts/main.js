'use strict';

const firstPromise = new Promise((resolve, reject) => {
  document.addEventListener('mousedown', (e) => {
    if (e.button === 0) {
      resolve('First promise was resolved');
    }
  });

  setTimeout(() => {
    reject(new Error('error'));
  }, 3000);
});

firstPromise
  .then(() => {
    createNotification('success', 'First promise was resolved');
  })
  .catch(() => {
    createNotification('error', 'First promise was rejected');
  });

const secondPromise = new Promise((resolve) => {
  document.addEventListener('mousedown', (e) => {
    resolve();
  });
});

secondPromise
  .then(() => {
    createNotification('success', 'Second promise was resolved');
  })
  .catch(() => {
    createNotification('error', 'Second promise was rejected');
  });

const thirdPromise = new Promise((resolve, reject) => {
  const clickTheSides = [false, false];

  document.addEventListener('mousedown', (e) => {
    if (e.button === 0) {
      clickTheSides[0] = true;
    }

    if (e.button === 2) {
      clickTheSides[1] = true;
    }

    if (clickTheSides[0] && clickTheSides[1]) {
      resolve();
    }
  });
});

thirdPromise
  .then(() => {
    createNotification('success', 'Third promise was resolved');
  })
  .catch(() => {
    createNotification('error', 'Third promise was rejected');
  });

function createNotification(notification, text) {
  const div = document.createElement('div');

  div.dataset.qa = 'notification';

  div.classList.add(notification);

  div.textContent = text;

  document.body.append(div);
}

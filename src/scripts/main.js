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
  document.addEventListener('click', () => {
    resolve('Second promise was resolved');
  });

  document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    resolve('Second promise was resolved');
  });
});

const thirdPromise = new Promise((resolve) => {
  let leftClick = false;
  let rightClick = false;

  const checkClick = () => {
    if (leftClick && rightClick) {
      resolve('Third promise was resolved');
    }
  };

  document.addEventListener('click', () => {
    leftClick = true;
    checkClick();
  });

  document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    rightClick = true;
    checkClick();
  });
});

const createMessage = (message, type) => {
  const div = document.createElement('div');

  div.dataset.qa = 'notification';
  div.classList.add(type);
  div.textContent = message;
  document.body.append(div);
};

firstPromise
  .then((message) => createMessage(message, 'success'))
  .catch((error) => createMessage(error.message, 'error'));

secondPromise
  .then((message) => createMessage(message, 'success'))
  .catch((error) => createMessage(error.message, 'error'));

thirdPromise
  .then((message) => createMessage(message, 'success'))
  .catch((error) => createMessage(error.message, 'error'));

'use strict';

const pushNotification = (description, type) => {
  const div = document.createElement('div');

  div.dataset.qa = 'notification';
  div.classList.add(type);

  const p = document.createElement('p');

  p.textContent = description;

  div.append(p);
  document.body.append(div);
};

const firstPromise = new Promise((resolve, reject) => {
  document.addEventListener('click', () => {
    resolve('First promise was resolved');
  });

  setTimeout(() => {
    reject(new Error('First promise was rejected'));
  }, 3000);
});

const secondPromise = new Promise((resolve) => {
  const resolveText = 'Second promise was resolved';

  document.addEventListener('click', () => {
    resolve(resolveText);
  });

  document.addEventListener('contextmenu', () => {
    resolve(resolveText);
  });
});

const thirdPromise = new Promise((resolve) => {
  let clickEvent = false;
  let contextmenuEvent = false;

  const checkIfBoth = () => {
    if (clickEvent && contextmenuEvent) {
      resolve('Third promise was resolved');
    }
  };

  document.addEventListener('click', () => {
    clickEvent = true;
    checkIfBoth();
  });

  document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    contextmenuEvent = true;
    checkIfBoth();
  });
});

const success = (desc) => {
  pushNotification(desc, 'success');
};
const error = (e) => {
  pushNotification(e.message, 'error');
};

firstPromise.then(success, error);
secondPromise.then(success, error);
thirdPromise.then(success, error);

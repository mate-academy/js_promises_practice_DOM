'use strict';

const body = document.querySelector('body');

function createDiv() {
  const div = document.createElement('div');

  div.dataset.qa = 'notification';

  return div;
}

function clearing() {
  document.removeEventListener('click', firstEventListener);
  clearTimeout(timeout);
}

let firstEventListener;
let timeout;

const firstPromise = new Promise((resolve, reject) => {
  firstEventListener = () => {
    resolve('First promise was resolved');
  };

  document.addEventListener('click', firstEventListener);

  timeout = setTimeout(() => {
    reject(new Error('First promise was rejected'));
  }, 3000);
});

firstPromise
  .then((result) => {
    const div = createDiv();

    div.classList.add('success');
    div.textContent = result;
    body.append(div);
    clearing();
  })
  .catch((result) => {
    const div = createDiv();

    div.classList.add('error');
    div.textContent = result;
    body.append(div);
    clearing();
  });

let secondEventListener;

const secondPromise = new Promise((resolve, reject) => {
  secondEventListener = () => {
    resolve('Second promise was resolved');
  };

  document.addEventListener('mousedown', secondEventListener);
});

secondPromise.then((result) => {
  const div = createDiv();

  div.classList.add('success');
  div.textContent = result;
  body.append(div);
  document.removeEventListener('mousedown', secondEventListener);
});

let thirdEventListener;

const thirdPromise = new Promise((resolve, reject) => {
  let leftClicked = false;
  let rightClicked = false;

  thirdEventListener = (e) => {
    if (e.button === 0) {
      leftClicked = true;
    }

    if (e.button === 2) {
      rightClicked = true;
    }

    if (leftClicked && rightClicked) {
      resolve('Third promise was resolved');
    }
  };
  document.addEventListener('mousedown', thirdEventListener);
});

thirdPromise.then((result) => {
  const div = createDiv();

  div.classList.add('success');
  div.textContent = result;
  body.append(div);
  document.removeEventListener('mousedown', secondEventListener);
});

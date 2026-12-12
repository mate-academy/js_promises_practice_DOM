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
  firstEventListener = (e) => {
    if (e.button === 0) {
      resolve('First promise was resolved');
    }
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
  .catch((error) => {
    const div = createDiv();

    div.classList.add('error');
    div.textContent = error.message;
    body.append(div);
    clearing();
  });

let secondEventListenerL;
let secondEventListenerR;

const secondPromise = new Promise((resolve, reject) => {
  let leftClicked = false;
  let rightClicked = false;

  secondEventListenerL = (f) => {
    if (f.button === 0) {
      leftClicked = true;
    }

    if (leftClicked || rightClicked) {
      resolve('Second promise was resolved');
    }
  };

  secondEventListenerR = (r) => {
    if (r.button === 2) {
      rightClicked = true;
    }

    if (leftClicked || rightClicked) {
      resolve('Second promise was resolved');
    }
  };

  document.addEventListener('click', secondEventListenerL);
  document.addEventListener('contextmenu', secondEventListenerR);
});

secondPromise
  .then((result) => {
    const div = createDiv();

    div.classList.add('success');
    div.textContent = result;
    body.append(div);
    document.removeEventListener('click', secondEventListenerL);
    document.removeEventListener('contextmenu', secondEventListenerR);
  })
  .catch((error) => {
    const div = createDiv();

    div.classList.add('error');
    div.textContent = error.message;
    body.append(div);
    document.removeEventListener('click', secondEventListenerL);
    document.removeEventListener('contextmenu', secondEventListenerR);
  });

let thirdEventListenerL;
let thirdEventListenerR;

const thirdPromise = new Promise((resolve, reject) => {
  let leftClicked = false;
  let rightClicked = false;

  thirdEventListenerL = (f) => {
    if (f.button === 0) {
      leftClicked = true;
    }

    if (leftClicked && rightClicked) {
      resolve('Third promise was resolved');
    }
  };

  thirdEventListenerR = (r) => {
    if (r.button === 2) {
      rightClicked = true;
    }

    if (leftClicked && rightClicked) {
      resolve('Third promise was resolved');
    }
  };

  document.addEventListener('click', thirdEventListenerL);
  document.addEventListener('contextmenu', thirdEventListenerR);
});

thirdPromise
  .then((result) => {
    const div = createDiv();

    div.classList.add('success');
    div.textContent = result;
    body.append(div);
    document.removeEventListener('click', thirdEventListenerL);
    document.removeEventListener('contextmenu', thirdEventListenerR);
  })
  .catch((error) => {
    const div = createDiv();

    div.classList.add('error');
    div.textContent = error.message;
    body.append(div);
    document.removeEventListener('click', thirdEventListenerL);
    document.removeEventListener('contextmenu', thirdEventListenerR);
  });

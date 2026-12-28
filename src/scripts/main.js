'use strict';

function showNotification(message, type) {
    const notification = document.createElement('div');

    notification.dataset.qa = 'notification';
    notification.className = `notification ${type}`;
    notification.textContent = message;

    document.body.append(notification);
}

const firstPromise = new Promise((resolve, reject) => {
    const timeoutId = setTimeout(() => {
        document.removeEventListener('click', handleClick);
        reject(new Error('First promise was rejected'));
    }, 3000);

    function handleClick(event) {
        if (event.button === 0) {
            clearTimeout(timeoutId);
            document.removeEventListener('click', handleClick);
            resolve('First promise was resolved');
        }
    }

    document.addEventListener('click', handleClick);
});

const secondPromise = new Promise((resolve) => {
    function handleClick(event) {
        if (event.button === 0 || event.button === 2) {
            document.removeEventListener('mousedown', handleClick);
            resolve('Second promise was resolved');
        }
    }

    document.addEventListener('mousedown', handleClick);
});

const thirdPromise = new Promise((resolve) => {
    let leftClicked = false;
    let rightClicked = false;

    function handleClick(event) {
        if (event.button === 0) {
            leftClicked = true;
        }

        if (event.button === 2) {
            rightClicked = true;
        }

        if (leftClicked && rightClicked) {
            document.removeEventListener('mousedown', handleClick);
            resolve('Third promise was resolved');
        }
    }

    document.addEventListener('mousedown', handleClick);
});

firstPromise.then(
    (message) => showNotification(message, 'success'),
    (error) => showNotification(error.message, 'error'),
);

secondPromise.then(
    (message) => showNotification(message, 'success'),
    (error) => showNotification(error.message, 'error'),
);

thirdPromise.then(
    (message) => showNotification(message, 'success'),
    (error) => showNotification(error.message, 'error'),
);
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

    function handleClick(e) {
        if (e.button === 0) {
            clearTimeout(timeoutId);
            document.removeEventListener('click', handleClick);
            resolve('First promise was resolved');
        }
    }

    document.addEventListener('click', handleClick);
});

const secondPromise = new Promise((resolve) => {
    function cleanup() {
        document.removeEventListener('click', handleLeftClick);
        document.removeEventListener('contextmenu', handleRightClick);
    }

    function handleLeftClick(e) {
        if (e.button === 0) {
            cleanup();
            resolve('Second promise was resolved');
        }
    }

    function handleRightClick() {
        cleanup();
        resolve('Second promise was resolved');
    }

    document.addEventListener('click', handleLeftClick);
    document.addEventListener('contextmenu', handleRightClick);
});

const thirdPromise = new Promise((resolve) => {
    let leftClicked = false;
    let rightClicked = false;

    function checkResolved() {
        if (leftClicked && rightClicked) {
            document.removeEventListener('click', handleLeftClick);
            document.removeEventListener('contextmenu', handleRightClick);
            resolve('Third promise was resolved');
        }
    }

    function handleLeftClick(e) {
        if (e.button === 0) {
            leftClicked = true;
            checkResolved();
        }
    }

    function handleRightClick() {
        rightClicked = true;
        checkResolved();
    }

    document.addEventListener('click', handleLeftClick);
    document.addEventListener('contextmenu', handleRightClick);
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
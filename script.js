import {initialVocabulary} from './data.js';

let repeatWords = new Set;
let randomWords = [];
const body = document.querySelector('.body');
const main = document.querySelector('.main');
const outputText = document.querySelector('.output_text');
const answerText = document.querySelector('.answer_text');
const inputText = document.querySelector('.input_text');
const areaEditable = document.querySelector('.area_editable');
let keys = Object.keys(initialVocabulary);
let len = keys.length - 1;
let count = 0;
let answer = '';
let answerTimeoutId = 0;
let nextTimeoutId = 0;
let prevTimeoutId = 0;
const TIMEOUT = 10 * 1000; // 10 секунд
const delay = 15 * 1000;
let lastActivity = new Date().getTime();
let waitingTimeoutId = 0;
const btnPrev = document.querySelector('.btn_prev');
const btnAnswer = document.querySelector('.btn_answer');
const btnNext = document.querySelector('.btn_next');
let autoNextSelector = false;
const btnRun = document.querySelector('.button_run');
const qtyStudied = document.querySelector('.qty_studied');
const qtyRepeated = document.querySelector('.qty_repeated');
const qtyStartedLearning = document.querySelector('.qty_started_learning');
const qtyBookmarked = document.querySelector('.qty_bookmarked');
const qtyPassed = document.querySelector('.qty_passed');
const qtyNumber = document.querySelector('.qty_number');
const currentNumber = document.querySelector('.input_number');
const btnToFirstWord = document.querySelector('.to_first_word');
const bookmark = document.querySelector('.bookmark');
const btnRepeat = document.querySelector('.btn_repeat');
const menu = document.querySelector('.menu');
const settingsContainer = document.querySelector('.settings-container');
const signInContainer = document.querySelector('.sign_in-container');
const settings = document.querySelector('.settings');
const autorisationForm = document.querySelector('.autorisation-form');
const setLocalStorageForm = document.querySelector('.set_localstorage-form');
const emailInput = document.querySelector('.email');
const passwordInput = document.querySelector('.password');
const getLocalstorageContainer = document.querySelector('.get_localstorage-container');
const getLocalstorageTextarea = document.querySelector('.get_localstorage-textarea');
const setLocalstorageContainer = document.querySelector('.set_localstorage-container');
const setLocalStorageTextarea = document.querySelector('.set_localstorage-textarea');
const settingOptions = document.querySelectorAll('.setting-option');
let continueWord = 0;
const fromSetting = document.querySelector('.from_setting');
const untilSetting = document.querySelector('.until_setting');
const btnRandom = document.querySelector('.btn_random');
const btnSwap = document.querySelector('.btn_swap');
const btnMenu = document.querySelector('.btn_menu');
const btnSettings = document.querySelector('.btn_settings');
const btnSignIn = document.querySelector('.btn_sign_in');
const btnGetLocalStorage = document.querySelector('.btn_get_localstorage');
const btnSetLocalStorage = document.querySelector('.btn_set_localstorage');
const deleteBookmarksCommand = document.querySelector('.delete_bookmarks');
const optionRightAnswBehavior = document.querySelector('.option_right_answ_behavior');
const optionWrongAnswBehavior = document.querySelector('.option_wrong_answ_behavior');
const optionSchemeChoice = document.querySelector('.option_scheme_choice');
const schemeInputsArr = document.querySelectorAll('.scheme');
const defaultSchemeInput = document.querySelector('.default_scheme_input');
const forwardSchemeInput = document.querySelector('.forward');
const forwardBackForwardSchemeInput = document.querySelector('.forward-back-forward');
const forwardForwardForwardSchemeInput = document.querySelector('.forward-forward-forward');
const forwardBackRandomSchemeInput = document.querySelector('.forward-back-random');
const forwardForwardRandomSchemeInput = document.querySelector('.forward-forward-random');
const qtyWordsForScheme = document.querySelector('.qty_words_for_scheme');
let response;
let start = 1;
let end = 1;
let subSetSize = 0;
const face = true;
const back = false;
let cardSide = face;
const objRepeat = {
  stateTurnedOn: false,
  btn: btnRepeat,
}
const objRandom = {
  stateTurnedOn: false,
  btn: btnRandom,
}

let wordStatisticList = {};
let lastFailWords = {};
let todayFailWords = new Set();
let todaySuccessWords = new Set();
let lastSchemeIndex = 0;
let fin = 0;

// let state = {
//   updateForNext() {
//     const inputNotEmpty = inputText.innerText;
//     const answerIsTrue = userAnswerIsTrue();
//     const rightQueueIsSmall = wordStatisticList[keys[count]].rightAnswerQueue < 10;
//     const wordIsBookmarked = repeatWords.has(keys[count]);
//     if (userAnswerIsTrue()) {
//       wordStatisticList[keys[count]].rightAnswerQueue++;
//       wordStatisticList[keys[count]].rightAnswerDate = new Date().toLocaleDateString();
//     } else {
//       if (rightQueueIsSmall && wordIsBookmarked) {
//         wordStatisticList[keys[count]].rightAnswerQueue = 0;
//         todayFailWords.add(keys[count]);
//       }
//     }
//     if (count < len){
//       count++;
//     } else {
//       count = 0;
//       if (objRepeat.stateTurnedOn){
//         keys = Array.from(repeatWords);
//         len = keys.length - 1;
//         qtyNumber.innerText = len + 1 + '';
//       }
//     }
//   },
//   updateForPrev() {
//     if (count > 0){
//       count--;
//     } else {
//       count = len;
//     }
//   },
// }

let state = {
  countNext() {
    count++;
  }
}



let controls = {
  // countNext() {
  //   if (count < len){
  //     count++;
  //   } else {
  //     count = 0;
  //     if (objRepeat.stateTurnedOn){
  //       keys = Array.from(repeatWords);
  //       len = keys.length - 1;
  //       qtyNumber.innerText = len + 1 + '';
  //     }
  //   }
  // },
  next() {
    // this.countNext();
    // debugging.introduce(this.next);
    nextWord();
  },
  back() {
    // debugging.introduce(this.back);
    prevWord();
  },
  show() {
    // debugging.introduce(this.show);
    showAnswer();
  },
  key(e) {
    keyInterpret(e);
  }
}

let uiAreas = {
  update() {
    changeWord();
  }
}

// let uiAreas = {
//   update() {
//     changeWord();
//   }
// }

const autoModeControl = {
  fin: 0,
  start: 0,
  qty: 0,
  countDown: 0,
  direction: 'forward',
  forward: () => controls.next(),
  backward: () => controls.back(),
  scheme: [],
  move() {
    this[this.direction]();
  }
}

class AutoUi {
  constructor(obj) {
    this.inicialObj = obj;
  }
  update() {
    this.inicialObj.update();
    if (optionSchemeChoice.checked) {
      autoModeControl.countDown--;
      if (autoModeControl.countDown % autoModeControl.qty == 0) {
        if (autoModeControl.scheme.length) {
          const newDirection = autoModeControl.scheme.pop();
          if (newDirection != autoModeControl.direction) {
            autoModeControl.countDown--;
          }
          autoModeControl.direction = newDirection;
        }
      }
    }
    // debugging.introduce(this.update);
  }
}

class SchemeDecoratedState {
  constructor(obj) {
    this.inicialObj = obj;
  }
  countNext() {
    // console.log('SchemeDecoratedState');
    const shiftBackCondition = autoNextSelector &&
      count == autoModeControl.fin &&
      autoModeControl.direction == 'forward';
    // console.log('shiftBackCondition = ' + shiftBackCondition);
    // console.log('autoNextSelector turned on ' + autoNextSelector);
    // console.log('count = ' + count);
    // console.log('autoModeControl.fin = ' + autoModeControl.fin);
    // console.log('count = autoModeControl.fin ' + count == autoModeControl.fin);
    // console.log('autoModeControl.direction = ' + autoModeControl.direction);
    if (shiftBackCondition) {
      count = autoModeControl.start;
      // console.log('shiftBackCondition ' + shiftBackCondition);
    } else {
      count++;
    }
    // debugging.introduce(this.countNext);
    // console.log('count = ' + count);
  }
}

class AutoControls {
  constructor(obj) {
    this.inicialObj = obj;
  }
  resetTimeouts() {
    if (answerTimeoutId) {
      clearTimeout(answerTimeoutId);
      answerTimeoutId = 0;
    }
    if (nextTimeoutId) {
      clearTimeout(nextTimeoutId);
      nextTimeoutId = 0;
    }
  }
  next() {
    // debugging.introduce(this.next);
    this.inicialObj.next();
    this.resetTimeouts();
    answerTimeoutId = setTimeout(() => controls.show(), delay);
  }
  back() {
    // debugging.introduce(this.back);
    if (autoModeControl.direction == 'forward' && !optionSchemeChoice.checked) {
      changeAutoNextSelector();
    } else {
      this.inicialObj.back();
      this.resetTimeouts();
      answerTimeoutId = setTimeout(() => controls.show(), delay);
    }
  }
  show() {
    this.resetTimeouts();
    if (optionSchemeChoice.checked && autoModeControl.countDown == 0) {
      changeAutoNextSelector();
    } else {
      nextTimeoutId = setTimeout(() => autoModeControl.move(), delay);
    }
    // debugging.introduce(this.show);
    this.inicialObj.show();
  }
  key(e) {
    this.inicialObj.key(e);
    lastActivity = new Date().getTime();
    clearTimeout(answerTimeoutId);
    answerTimeoutId = 0;
    if (waitingTimeoutId == 0) {
      waitingTimeoutId = setInterval(() => {
        if (new Date().getTime() - lastActivity > TIMEOUT) {
          controls.show();
          // showAnswer();
          clearTimeout(waitingTimeoutId);
          waitingTimeoutId = 0;
        }
      }, 1000);
    }
  }
}

class SchemeControls {
  constructor(obj) {
    this.inicialObj = obj;
  }
  next() {
    this.inicialObj.next();
  }
  back() {
      this.inicialObj.back();
  }
  show() {
    this.inicialObj.show();
  }
  key(e) {
    switch (e.key){
      case 'F5':
        e.preventDefault();
        changeBookmarkState();
        break;
      case 'Enter':
        if (e.target != currentNumber) {
          e.preventDefault();
          if (answerText.innerHTML == '') {
            controls.show(e);
            if (waitingTimeoutId) {
              clearTimeout(waitingTimeoutId);
              waitingTimeoutId = 0;
            }
          } else {
            // controls.next();
            autoModeControl.move();
          }
        }
        break;
      default:
        if (!event.ctrlKey && !event.altKey) {
          if (e.target != currentNumber & e.target != inputText & (inputText.innerHTML == '' || inputText.innerHTML == '<br>') & settingsContainer.classList.contains("hidden") & !menu.classList.contains("display_block")) {
            inputText.focus();
          }
        }
    }
  }
}

qtyNumber.innerText = len + 1 + '';

btnAnswer.addEventListener('click', () => controls.show());
// btnAnswer.addEventListener('click', showAnswer);
btnNext.addEventListener('click', () => controls.next());
btnPrev.addEventListener('click', () => controls.back());
btnRun.addEventListener('click', changeAutoNextSelector);
btnSwap.addEventListener('click', turnCardFace);
inputText.addEventListener('keyup', checkAnswer);
btnMenu.addEventListener('click', showMenu);
btnSettings.addEventListener('click', showSettings);
btnSignIn.addEventListener('click', showSignInForm);
btnGetLocalStorage.addEventListener('click', showGetLocalStorageTextarea);
btnSetLocalStorage.addEventListener('click', showSetLocalStorageTextarea);
settingsContainer.addEventListener('click', (e) => closeSettings(e));
signInContainer.addEventListener('click', (e) => closeSignInForm(e));
getLocalstorageContainer.addEventListener('click', (e) => closeGetLocalstorageTextarea(e));
setLocalstorageContainer.addEventListener('click', (e) => closeSetLocalstorageTextarea(e));
autorisationForm.addEventListener('submit', (e) => signIn(e));
setLocalStorageForm.addEventListener('submit', (e) => reWriteLocalStorage(e));
document.addEventListener('click', (e) => closeMenu(e));
deleteBookmarksCommand.addEventListener('click', deleteBookmarks);
optionSchemeChoice.addEventListener('click', enableSchemeChoice);
schemeInputsArr.forEach((item) => {
  item.addEventListener('click', changeLastSchemeIndex);
});

function checkAnswer() {
  if (userAnswerIsTrue()) {
    areaEditable.classList.add('right_answer');
    if (objRandom.stateTurnedOn) {
      todaySuccessWords.add(keys[count]);
    }
    // previous condition was objRepeat.stateTurnedOn && optionRightAnswBehavior.checked
    if (optionRightAnswBehavior.checked) {
      if (repeatWords.has(keys[count])) changeBookmarkState();
    }
  } else {
    areaEditable.classList.remove('right_answer');
  }
}

function changeWord() {
  areaEditable.classList.remove('right_answer');
  outputText.classList.add('invisible');
  answerText.classList.add('invisible');
  inputText.classList.add('invisible');
  setTimeout(() => {
    outputText.innerText = "";
    answerText.innerText = "";
    inputText.innerText = "";
  }, 500);
  answer = getAnswer();
  setTimeout(() => {
    outputText.innerText = getWord();
    if (repeatWords.size && repeatWords.has(keys[count])) {
      bookmark.classList.add('bookmark_filled');
    } else {
      bookmark.classList.remove('bookmark_filled');
    }
    outputText.classList.remove('invisible');
    inputText.classList.remove('invisible');
  }, 500);
}

function nextWord() {
  const inputNotEmpty = inputText.innerText;
  const answerIsTrue = userAnswerIsTrue();
  const rightQueueIsSmall = wordStatisticList[keys[count]].rightAnswerQueue < 10;
  const wordIsBookmarked = repeatWords.has(keys[count]);
  if (answerIsTrue) {
    wordStatisticList[keys[count]].rightAnswerQueue++;
    if (+qtyStudied.innerText != getWellknownWords(10).length){
      qtyStudied.innerText = getWellknownWords(10).length;
    }
    const moreThanThreeTimesSequence = getWellknownWords(3).length;
    const calcQtyRepeated = moreThanThreeTimesSequence - getWellknownWords(10).length;
    if (+qtyRepeated.innerText != calcQtyRepeated){
      qtyRepeated.innerText = calcQtyRepeated;
    }
    const calcQtyStartedLearning = getWellknownWords(1).length - moreThanThreeTimesSequence;
    if (+qtyStartedLearning.innerText != calcQtyStartedLearning){
      qtyStartedLearning.innerText = calcQtyStartedLearning;
    }
    wordStatisticList[keys[count]].rightAnswerDate = new Date().toLocaleDateString();
  } else {
    // if (inputNotEmpty && answerIsFalse && rightQueueIsSmall && wordIsBookmarked) {
      // deleted inputNotEmpty condition as if wordIsBookmarked then user confirm that
      // he does not know the answer
      if (rightQueueIsSmall && wordIsBookmarked) {
        wordStatisticList[keys[count]].rightAnswerQueue = 0;
        if (+qtyStudied.innerText != getWellknownWords(10).length){
          qtyStudied.innerText = getWellknownWords(10).length
        }
        const moreThanThreeTimesSequence = getWellknownWords(3).length;
        const calcQtyRepeated = moreThanThreeTimesSequence - getWellknownWords(10).length;
        if (+qtyRepeated.innerText != calcQtyRepeated){
          qtyRepeated.innerText = calcQtyRepeated;
        }
        const calcQtyStartedLearning = getWellknownWords(1).length - moreThanThreeTimesSequence;
        if (+qtyStartedLearning.innerText != calcQtyStartedLearning){
          qtyStartedLearning.innerText = calcQtyStartedLearning;
        }
        todayFailWords.add(keys[count]);
      }
  }
  if (count < len){
    state.countNext();
    // const shiftBackCondition = optionSchemeChoice.checked && autoNextSelector &&
    //   count == autoModeControl.fin &&
    //   autoModeControl.direction == 'forward';
    // if (shiftBackCondition) {
    //   count = autoModeControl.start;
    // } else {
    //   // count++;
    //   state.countNext();
    // }
  } else {
    count = 0;
    if (objRepeat.stateTurnedOn){
      keys = Array.from(repeatWords);
      len = keys.length - 1;
      qtyNumber.innerText = len + 1 + '';
    }
  }
  uiAreas.update();
  // changeWord();
  currentNumber.value = count + 1;
  // debugging.introduce(nextWord);
}

function prevWord() {
  if (userAnswerIsTrue()) {
    wordStatisticList[keys[count]].rightAnswerQueue++;
    if (+qtyStudied.innerText != getWellknownWords(10).length){
      qtyStudied.innerText = getWellknownWords(10).length
    }
    const moreThanThreeTimesSequence = getWellknownWords(3).length;
    const calcQtyRepeated = moreThanThreeTimesSequence - getWellknownWords(10).length;
    if (+qtyRepeated.innerText != calcQtyRepeated){
      qtyRepeated.innerText = calcQtyRepeated;
    }
    const calcQtyStartedLearning = getWellknownWords(1).length - moreThanThreeTimesSequence;
    if (+qtyStartedLearning.innerText != calcQtyStartedLearning){
      qtyStartedLearning.innerText = calcQtyStartedLearning;
    }
    wordStatisticList[keys[count]].rightAnswerDate = new Date().toLocaleDateString();
  }
  if (count > 0){
    count--;
  } else {
    count = len;
  }
  uiAreas.update();
  // changeWord();
  setTimeout(() => {
    answerText.innerText = answer;
    answerText.classList.remove('invisible');
  }, 500);
  currentNumber.value = count + 1;
  // debugging.introduce(prevWord);
}

function showAnswer(e) {
  if (answerText.innerText == "") {
    answerText.innerText = answer;
    answerText.classList.remove('invisible');
  }
  if (!userAnswerIsTrue()) {
    if (optionWrongAnswBehavior.checked) {
      if (!repeatWords.has(keys[count])) changeBookmarkState();
    }
  }
  // debugging.introduce(showAnswer);
}

body.addEventListener('keydown', (e) => controls.key(e));
// body.addEventListener('keydown', keyInterpret);

function keyInterpret(e) {
  // console.log(e.key);
  switch (e.key){
    case 'F2':
      e.preventDefault();
      controls.show(e);
      break;
    case 'F1':
      e.preventDefault();
      controls.back();
      break;
    case 'F3':
      e.preventDefault();
      controls.next();
      break;
    case 'F5':
      e.preventDefault();
      changeBookmarkState();
      break;
    case 'Enter':
      if (e.target != currentNumber) {
        e.preventDefault();
        if (answerText.innerHTML == '') {
          controls.show(e);
          if (waitingTimeoutId) {
            clearTimeout(waitingTimeoutId);
            waitingTimeoutId = 0;
          }
        } else {
          // controls.next();
          autoModeControl.move();
        }
      }
      break;
    default:
      if (!event.ctrlKey && !event.altKey) {
        if (e.target != currentNumber & e.target != inputText & (inputText.innerHTML == '' || inputText.innerHTML == '<br>') & settingsContainer.classList.contains("hidden") & !menu.classList.contains("display_block")) {
          inputText.focus();
        }
      }
  }
}

function keyInterpretModified(e) {
  switch (e.key){
    case 'F2':
      e.preventDefault();
      break;
    case 'F1':
      e.preventDefault();
      break;
    case 'F3':
      e.preventDefault();
      controls.next();
      break;
    case 'F5':
      e.preventDefault();
      changeBookmarkState();
      break;
    case 'Enter':
      if (e.target != currentNumber) {
        e.preventDefault();
        if (answerText.innerHTML == '') {
          controls.show(e);
          if (waitingTimeoutId) {
            clearTimeout(waitingTimeoutId);
            waitingTimeoutId = 0;
          }
        } else {
          // controls.next();
          autoModeControl.move();
        }
      }
      break;
    default:
      if (!event.ctrlKey && !event.altKey) {
        if (e.target != currentNumber & e.target != inputText & (inputText.innerHTML == '' || inputText.innerHTML == '<br>') & settingsContainer.classList.contains("hidden") & !menu.classList.contains("display_block")) {
          inputText.focus();
        }
      }
  }
}

function userAnswerIsTrue() {
  let answerInLowerCase = getAnswer().toLowerCase().trim();
  answerInLowerCase = answerInLowerCase.replaceAll("’", "'");
  answerInLowerCase = answerInLowerCase.replaceAll("‘", "'");
  answerInLowerCase = answerInLowerCase.replaceAll("'ve", " have");
  answerInLowerCase = answerInLowerCase.replaceAll("n't", " not");
  answerInLowerCase = answerInLowerCase.replaceAll("'m", " am");
  answerInLowerCase = answerInLowerCase.replaceAll("'re", " are");
  answerInLowerCase = answerInLowerCase.replaceAll("…", "...");
  answerInLowerCase = answerInLowerCase.replaceAll("…", "...");
  let inputInLowerCase = inputText.innerText.toLowerCase().trim();
  inputInLowerCase = inputInLowerCase.replaceAll("’", "'");
  inputInLowerCase = inputInLowerCase.replaceAll("‘", "'");
  inputInLowerCase = inputInLowerCase.replaceAll("'ve", " have");
  inputInLowerCase = inputInLowerCase.replaceAll("n't", " not");
  inputInLowerCase = inputInLowerCase.replaceAll("'m", " am");
  inputInLowerCase = inputInLowerCase.replaceAll("'re", " are");
  inputInLowerCase = inputInLowerCase.replaceAll("…", "...");
  if (answerInLowerCase != inputInLowerCase) {
    answerInLowerCase = answerInLowerCase.replace("?", "");
  }
  if (answerInLowerCase != inputInLowerCase) {
    answerInLowerCase = answerInLowerCase.replace("-", " ");
  }
  if (answerInLowerCase != inputInLowerCase) {
    answerInLowerCase = answerInLowerCase.replace("!", "");
  }
  if (answerInLowerCase != inputInLowerCase) {
    if (answerInLowerCase.endsWith('.')) {
      answerInLowerCase = answerInLowerCase.slice(0,-1);
    }
    answerInLowerCase = answerInLowerCase.replace("!", "");
  }
  if (answerInLowerCase != inputInLowerCase) {
    if (answerInLowerCase.includes(';')) {
      const arr = answerInLowerCase.split(';');
      for (let i = 0; i < arr.length; i++) {
        let item = arr[i].trim();
        if (item == inputInLowerCase) {
          answerInLowerCase = item;
          break;
        }
      }
    }
  }
  return answerInLowerCase == inputInLowerCase;
}

function changeAutoNextSelector(){
  autoNextSelector = !autoNextSelector;
  if (autoNextSelector){
    controls = new AutoControls(controls);
    uiAreas = new AutoUi(uiAreas);
    let qty = 0;
    if (optionSchemeChoice.checked) {
      // console.log('optionSchemeChoice.checked:', optionSchemeChoice.checked);
      controls.inicialObj.key = keyInterpretModified;
      btnPrev.disabled = true;
      btnAnswer.disabled = true;
      autoModeControl.start = count;
      qty = Math.min(qtyWordsForScheme.value, len - count);
      qtyWordsForScheme.value = qty;
      autoModeControl.qty = qty;
      autoModeControl.fin = count + qty - 1;
      currentScheme = document.querySelector('.scheme:checked');
      switch (currentScheme.id) {
        case 'forward':
          autoModeControl.scheme = ['forward'];
          autoModeControl.countDown = qty - 1;
          break;
        case 'forward-back-forward':
          autoModeControl.scheme = ['forward', 'backward', 'forward'].reverse();
          autoModeControl.countDown = qty * 3  - 1;
          break;
        case 'forward-forward-forward':
          autoModeControl.scheme = ['forward', 'forward', 'forward'];
          autoModeControl.countDown = qty * 3  - 1;
          break;
        case 'forward-back-random':
          autoModeControl.scheme = ['forward', 'backward', 'random'].reverse();
          autoModeControl.countDown = qty * 3  - 1;
          break;
        case 'forward-forward-random':
          autoModeControl.scheme = ['forward', 'forward', 'random'].reverse();
          autoModeControl.countDown = qty * 3  - 1;
          break;
      }
    }
    btnRun.classList.add('active');
    if (optionSchemeChoice.checked) {
      autoModeControl.direction = autoModeControl.scheme.pop();
    }
    if (answerText.innerText == "") {
      answerTimeoutId = setTimeout(() => controls.show(), delay);
      // answerTimeoutId = setTimeout(() => showAnswer(), delay);
    } else {
      nextTimeoutId = setTimeout(() => controls.next(), delay);
    }
  } else {
    controls = controls.inicialObj;
    controls.key = keyInterpret;
    uiAreas = uiAreas.inicialObj;
    btnRun.classList.remove('active');
    btnPrev.disabled = false;
    btnAnswer.disabled = false;
    clearTimeout(answerTimeoutId);
    answerTimeoutId = 0;
    if (nextTimeoutId) {
      clearTimeout(nextTimeoutId);
      nextTimeoutId = 0;
    }
    autoModeControl.fin = 0;
    autoModeControl.start = 0;
    autoModeControl.countDown = 0;
    autoModeControl.direction = 'forward';
    autoModeControl.scheme = [];
  }
  // debugging.introduce(changeAutoNextSelector);
}

function setLocalStorage() {
  localStorage.setItem('count', count);
  if (repeatWords.size != 0) {
    localStorage.setItem('repeatWords', JSON.stringify(Array.from(repeatWords)));
  } else {
    localStorage.setItem('repeatWords', '');
  }
  if (objRepeat.stateTurnedOn) {
    localStorage.setItem('continueWord', continueWord);
    localStorage.setItem('repeatState', objRepeat.stateTurnedOn);
  } else {
    localStorage.setItem('continueWord', '');
    localStorage.setItem('repeatState', '');
  }
  if (objRandom.stateTurnedOn) {
    localStorage.setItem('continueWord', continueWord);
    localStorage.setItem('randomState', objRandom.stateTurnedOn);
    localStorage.setItem('randomWords', JSON.stringify(keys));
  } else {
    localStorage.setItem('continueWord', '');
    localStorage.setItem('randomState', '');
    localStorage.setItem('randomWords', '');
  }
  // 04/09/2026
  // localStorage.setItem('wordStatisticList', JSON.stringify(wordStatisticList));
  if (wordStatisticList) {
    localStorage.setItem('wordStatisticList', JSON.stringify(wordStatisticList));
  }
  if (todayFailWords.size) {
    const prepareToSave = {};
    prepareToSave.date = new Date().toLocaleDateString();
    prepareToSave.set = [...todayFailWords];
    localStorage.setItem('lastFailWords', JSON.stringify(prepareToSave));
  } else {
    localStorage.setItem('lastFailWords', JSON.stringify({}))
  }
  localStorage.setItem('todaySuccessWords', JSON.stringify([...todaySuccessWords]));
  settingOptions.forEach((option, i) => {
    if (option.id) {
      localStorage.setItem(option.id, +option.checked);
    }
  });
  localStorage.setItem('lastSchemeIndex', lastSchemeIndex);
  localStorage.setItem('qtyWordsForScheme', qtyWordsForScheme.value);
}
let str = '';
function reWriteLocalStorage(e) {
  e.preventDefault();
  let confirmed = false;
  confirmed = confirm('Вы действительно хотите перезаписать localstorage?');
  if (confirmed) {
    str = setLocalStorageTextarea.value;
    const obj = JSON.parse(str);
    const count = obj.count;
    const repeatWords = obj.repeatWords;
    const continueWord = obj.continueWord;
    const repeatState = obj.repeatState;
    const randomState = obj.randomState;
    const randomWords = obj.randomWords;
    const wordStatisticList = obj.wordStatisticList;
    const lastFailWords = obj.lastFailWords;
    const todaySuccessWords = obj.todaySuccessWords;
    const lastSchemeIndex = obj.lastSchemeIndex;
    const qtyWordsForScheme = obj.qtyWordsForScheme;
    localStorage.setItem('count', count);
    localStorage.setItem('repeatWords', repeatWords);
    localStorage.setItem('continueWord', continueWord);
    localStorage.setItem('repeatState', repeatState);
    localStorage.setItem('continueWord', continueWord);
    localStorage.setItem('randomState', randomState);
    localStorage.setItem('randomWords', randomWords);
    localStorage.setItem('wordStatisticList', wordStatisticList);
    localStorage.setItem('lastFailWords', lastFailWords);
    localStorage.setItem('todaySuccessWords', todaySuccessWords);
    settingOptions.forEach((option, i) => {
      if (option.id) {
        localStorage.setItem(option.id, obj[option.id]);
      }
    });
    localStorage.setItem('lastSchemeIndex', lastSchemeIndex);
    localStorage.setItem('qtyWordsForScheme', qtyWordsForScheme);
    getLocalStorage();
  }
}

// window.addEventListener('beforeunload', setLocalStorage);
window.addEventListener('visibilitychange', setLocalStorage);
window.addEventListener('pagehide', setLocalStorage);

function getLocalStorage() {
  if (localStorage.getItem('count')) {
    count = +localStorage.getItem('count');
    continueWord = +localStorage.getItem('continueWord');
    objRepeat.stateTurnedOn = Boolean(localStorage.getItem('repeatState'));
    objRandom.stateTurnedOn = Boolean(localStorage.getItem('randomState'));
    settingOptions.forEach((option, i) => {
      if (option.id) {
        option.checked = +localStorage.getItem(option.id);
      }
    });
    lastSchemeIndex = +localStorage.getItem('lastSchemeIndex');
    qtyWordsForScheme.value = +localStorage.getItem('qtyWordsForScheme') || '';
    enableSchemeChoice();
    if (localStorage.getItem('repeatWords')) {
      repeatWords = new Set(JSON.parse(localStorage.getItem('repeatWords')));
    }
    if (localStorage.getItem('randomWords')) {
      randomWords = JSON.parse(localStorage.getItem('randomWords'));
    }
    if (localStorage.getItem('wordStatisticList') != null) {
      wordStatisticList = JSON.parse(localStorage.getItem('wordStatisticList'));
    }
  }
  if (wordStatisticList[keys[0]] == undefined) {
    keys.forEach((key) => {
      const wordStatistic = {
        lastBookmarked: '',
        rightAnswerDate: '',
        showings: [],
        rightAnswerQueue: 0,
      };
      wordStatisticList[key] = wordStatistic;
    });
  }
  if (localStorage.getItem('lastFailWords') != null) {
    lastFailWords = JSON.parse(localStorage.getItem('lastFailWords'));
    if (lastFailWords.hasOwnProperty('set')) {
      lastFailWords.set = new Set(lastFailWords.set);
    }
  }
  answer = getAnswer();
  if (objRepeat.stateTurnedOn) {
    keys = Array.from(repeatWords);
    updatePage(objRepeat);
  } else if (objRandom.stateTurnedOn) {
    keys = Array.from(randomWords);
    updatePage(objRandom);
  } else {
    outputText.innerText = getWord();
    currentNumber.value = count + 1;
    qtyStudied.innerText = getWellknownWords(10).length;
    const moreThanThreeTimesSequence = getWellknownWords(3).length;
    qtyRepeated.innerText = moreThanThreeTimesSequence - getWellknownWords(10).length;
    qtyStartedLearning.innerText = getWellknownWords(1).length - moreThanThreeTimesSequence;
    if (repeatWords.size && repeatWords.has(getKey())) {
      bookmark.classList.add('bookmark_filled');
    } else {
      bookmark.classList.remove('bookmark_filled');
    }
    qtyBookmarked.innerText = repeatWords.size || '0';
  }
  todaySuccessWords = new Set(JSON.parse(localStorage.getItem('todaySuccessWords')));
  qtyPassed.innerText = keys.filter((key) => {
    const keyProperties = wordStatisticList[key];
    return keyProperties.lastBookmarked || keyProperties.rightAnswerDate;
  }).length;
}

window.addEventListener('load', getLocalStorage);

currentNumber.addEventListener('change', goToWord);

function goToWord() {
  if (autoNextSelector) {
    if (optionSchemeChoice.checked) {
      autoModeControl.countDown = autoModeControl.countDown + count - currentNumber.value - 1;
    }
  }
  count = currentNumber.value - 1;
  answer = getAnswer();
  uiAreas.update();
  // changeWord();
}

btnToFirstWord.addEventListener('click', toFirstWord);
function toFirstWord() {
  currentNumber.value = 1;
  goToWord();
}

currentNumber.style.width = qtyNumber.offsetWidth + 'px';
qtyWordsForScheme.style.width = qtyNumber.offsetWidth + 5 + 'px';

bookmark.addEventListener('click', changeBookmarkState);
function changeBookmarkState() {
  bookmark.classList.toggle('bookmark_filled');
  if (repeatWords.size && repeatWords.has(keys[count])) {
    repeatWords.delete(answer);
    qtyBookmarked.innerText = repeatWords.size || '0';
    if (objRepeat.stateTurnedOn){
      if (repeatWords.size == 0){
        wordStatisticList[keys[count]].rightAnswerQueue++;
        if (+qtyStudied.innerText != getWellknownWords(10).length){
          qtyStudied.innerText = getWellknownWords(10).length
        }
        const moreThanThreeTimesSequence = getWellknownWords(3).length;
        const calcQtyRepeated = moreThanThreeTimesSequence - getWellknownWords(10).length;
        if (+qtyRepeated.innerText != calcQtyRepeated){
          qtyRepeated.innerText = calcQtyRepeated;
        }
        const calcQtyStartedLearning = getWellknownWords(1).length - moreThanThreeTimesSequence;
        if (+qtyStartedLearning.innerText != calcQtyStartedLearning){
          qtyStartedLearning.innerText = calcQtyStartedLearning;
        }
        wordStatisticList[keys[count]].rightAnswerDate = new Date().toLocaleDateString();
        repeatToggle();
      }
    }
  } else {
    repeatWords.add(keys[count]);
    qtyBookmarked.innerText = repeatWords.size;
    wordStatisticList[keys[count]].lastBookmarked = new Date().toLocaleDateString();
  }
}

btnRepeat.addEventListener('click', repeatToggle);
function repeatToggle() {
  if (objRandom.stateTurnedOn) randomSet();
  if (objRepeat.stateTurnedOn) {
    modeOff(objRepeat);
    updatePage(objRepeat);
  } else {
    if (repeatWords.size) {
      objRepeat.stateTurnedOn = true;
      continueWord = count;
      count = 0;
      keys = Array.from(repeatWords);
      updatePage(objRepeat);
    }
  }
}

function modeOff(objMode) {
  objMode.stateTurnedOn = false;
  count = continueWord;
  keys = Object.keys(initialVocabulary);
}

function updatePage(objMode) {
  objMode.btn.classList.toggle('active');
  len = keys.length - 1;
  qtyNumber.innerText = len + 1 + '';
  answer = getAnswer();
  currentNumber.value = count + 1;
  uiAreas.update();
  // changeWord();
}

btnRandom.addEventListener('click', randomSet);
function randomSet() {
  let len;
  let keysSet;
  let tempSet;
  let wellKnownWords;
  let knownWords;
  let wellKnownWordsFiltered;
  let excludedWords = [];
  let qtySameItems;
  let limOnDeletion;
  let qtyNotRandomWords;
  let setA;
  let setB;
  let setC;
  let setF;
  let setG;
  let setH;
  const percentNotRandomWords = 20;
  if (objRepeat.stateTurnedOn) {
    modeOff(objRepeat);
    updatePage(objRepeat);
  }
  if (objRandom.stateTurnedOn) {
    modeOff(objRandom);
    updatePage(objRandom);
  } else {
    try {
      start = +safePrompt('Введите начальную границу выборки', 1) - 1;
      end = +safePrompt('Введите конечную границу выборки', count + 1);
      subSetSize = +safePrompt('Введите количество слов в выборке. \r Ноль, если выборка полная.', 20);
    } catch (e) {
      return;
    }
    if (end > start) {
      len = end - start;
      subSetSize = Math.min(subSetSize, len) || len;
      objRandom.stateTurnedOn = !objRandom.stateTurnedOn;
      keysSet = keys.slice(start, end);
      // randomWords;
      shuffle(keysSet);
      console.log('Base keyset:');
      // 09/09/2026
      // console.log(keysSet.slice(0, subSetSize));
      console.log(keysSet);
      setA = new Set(keysSet);
      // shift the only words from lastFailWords.set which keysSet contained to begining
      // of keysSet
      // TODO: it would be better if wellKnownWords were replaced first on words from lastFailWords.set
      // and then other words from the keysSet.
      if (lastFailWords.date) {
        if (lastFailWords.date != new Date().toLocaleDateString()) {
          qtyNotRandomWords = Math.round(subSetSize * percentNotRandomWords / 100);
          setG = setA.intersection(lastFailWords.set);
          if (setG.size > qtyNotRandomWords) {
            setG = new Set([...setG].slice(0, qtyNotRandomWords));
          }
          console.log('Words for repeat');
          console.log(setG);
          setG.forEach((item) => {
            // lastFailWords.set.delete(item);
            let i = Math.floor(Math.random() * subSetSize);
            // for prevent the same value of i several times
            while (setG.has(keysSet[i])) {
              i = Math.floor(Math.random() * subSetSize);
            }
            let j = keysSet.indexOf(item);
            [keysSet[i], keysSet[j]] = [keysSet[j], keysSet[i]];
          });
          // if (lastFailWords.set.size == 0) lastFailWords = {};
          // 09/09/2026
          setA = new Set(keysSet);
        }
        // setA = new Set(keysSet);
      }
      // delete from keysSet words which have property rightAnswerQueue > 10
      // or rightAnswerQueue > 3 and was shown less than 14 days ago
      limOnDeletion = len - subSetSize;
      if (limOnDeletion) {
        // const millisecondsInDay =  1000 * 60 * 60 * 24;
        // 09/09/2026 001
        // Why: when wellKnownWords became equal to len, after limitaition it by
        // [len -  subSetSize] value and making setA.difference(setC) operation
        // thare always rest only last [subSetSize] words from
        // inicial keyset (from start to end) in setA. Every time the same words
        // were shown in randomSet

        // wellKnownWords = keys.filter((key) => {
        wellKnownWords = keysSet.filter((key) => wordStatisticList[key].rightAnswerQueue >= 10);
        knownWords = keysSet.filter((key) => {
          const rightAnswerQueue = wordStatisticList[key].rightAnswerQueue;
          // let dateStrFormat;
          let dateStrFormat = wordStatisticList[key].rightAnswerDate;
          // let rightAnswerDate;
          let rightAnswerDate = dateStrFormat ? stringToDate(dateStrFormat) : new Date(1990);
          // if (wordStatisticList[key].rightAnswerDate) {
            // dateStrFormat = wordStatisticList[key].rightAnswerDate;
            // rightAnswerDate = new Date(dateStrFormat.split('.').reverse().join());
          // } else {
          //   rightAnswerDate = new Date(1990);
          // }
          const passDays = Math.floor((today - rightAnswerDate) / millisecondsInDay);
          return rightAnswerQueue < 10 && rightAnswerQueue >= 3 && passDays <= 14;
        });
        console.log('Keyset with words for repeat:');
        console.log(keysSet.slice(0, subSetSize));
        console.log('Well known words:');
        console.log(wellKnownWords);
        console.log('Known words:');
        console.log(knownWords);
        let wellKnownWordsSet = new Set(wellKnownWords);
        let knownWordsSet = new Set(knownWords);

        // let delSet = todaySuccessWords.union(wellKnownWordsSet).union(knownWordsSet);
        let delSet = todaySuccessWords.union(knownWordsSet).union(wellKnownWordsSet);
        if (delSet.size > limOnDeletion) {
          delSet = new Set([...delSet].slice(0, limOnDeletion));
        }
        setF = new Set(keysSet.slice(0,subSetSize));
        setA = setA.difference(delSet);
        keysSet = Array.from(setA);
        console.log('Excluded well known words:');
        console.log([...setF.intersection(wellKnownWordsSet)]);
        console.log('Excluded known words:');
        console.log([...setF.intersection(knownWordsSet)]);
        console.log('Excluded last success words:');
        console.log([...setF.intersection(todaySuccessWords)]);
        console.log('Final keyset:');
        console.log(keysSet.slice(0, subSetSize));
        console.log('Word status:');
        console.log(debugging.isWellKnown(keysSet.slice(0, subSetSize)));
        console.log('Word statistic:');
        console.log(debugging.getWordsStatistic(keysSet.slice(0, subSetSize)));
        todaySuccessWords = new Set();

        //   // 14/09/2026
        // if (wellKnownWords) {
        //   console.log('Keyset with words for repeat:');
        //   console.log(keysSet.slice(0, subSetSize));
        //   console.log('Well known words:');
        //   console.log(wellKnownWords);
        //   // 09/09/2026 001
        //   // after replace keys on keysSet array to get wellKnownWords
        //   // setB.intersection(setA) always gives setB
        //
        //   // setB = new Set(wellKnownWords);
        //   // setC = setB.intersection(setA);
        //   setC = new Set(wellKnownWords);
        //   setF = new Set(keysSet.slice(0,subSetSize));
        //   if (setC.size) {
        //     if (setC.size > limOnDeletion) {
        //       setC = new Set([...setC].slice(0, limOnDeletion));
        //     }
        //     setA = setA.difference(setC);
        //     keysSet = Array.from(setA);
        //     console.log('Excluded well known words:');
        //     console.log([...setF.intersection(setC)]);
        //     console.log('Current keyset:');
        //     console.log(keysSet.slice(0, subSetSize));
        //   }
        //   // delete words from todaySuccessWords which keysSet contained
        //   if (todaySuccessWords.size) {
        //     setH = setA.intersection(todaySuccessWords);
        //     if (setH.size) {
        //       // limOnDeletion is calculated so that not to make keysSet
        //       // less than [subSetSize]
        //       limOnDeletion = limOnDeletion - setC.size;
        //       setF = new Set(keysSet.slice(0,subSetSize));
        //       if (todaySuccessWords.size > limOnDeletion) {
        //         todaySuccessWords = new Set([...todaySuccessWords].slice(0, limOnDeletion));
        //       }
        //       setA = setA.difference(todaySuccessWords);
        //       keysSet = Array.from(setA);
        //       console.log('Excluded last success words:');
        //       console.log([...setF.intersection(todaySuccessWords)]);
        //       console.log('Final keyset:');
        //       console.log(keysSet.slice(0, subSetSize));
        //     }
        //   }
        //   console.log('Word status:');
        //   console.log(debugging.isWellKnown(keysSet.slice(0, subSetSize)));
        //   console.log('Word statistic:');
        //   console.log(debugging.getWordsStatistic(keysSet.slice(0, subSetSize)));
        //   todaySuccessWords = new Set();
        // }
      }
      continueWord = count;
      count = 0;
      keys = keysSet.slice(0, subSetSize);
      updatePage(objRandom);
    } else {
      alert('Введены некорректные данные, попробуйте снова.');
    }
  }
}

function safePrompt(message, defVal) {
  const result = prompt(message, defVal);
  if (result === null) {
      throw new Error('Операция отменена пользователем');
  }
  return result;
}

function shuffle(array){
	const len = array.length;
	for (let i = 0; i < len; i++){
		let j = Math.floor(Math.random() * len);
		[array[i], array[j]] = [array[j], array[i]];
	}
  return array;
}

function turnCardFace() {
  cardSide = !cardSide;
  uiAreas.update();
  // changeWord();
}

function getAnswer() {
  let res = undefined;
  if (cardSide == face){
    res = keys[count];
  } else {
    res = initialVocabulary[keys[count]];
  }
  return res;
}

function getWord() {
  let res = undefined;
  if (cardSide == back){
    res = keys[count];
  } else {
    res = initialVocabulary[keys[count]];
  }
  return res;
}

function getKey() {
  return initialVocabulary[keys[count]];
}
function getWellknownWords(tres1, var2, var3) {
  let tresold1;
  let tresold2;
  let passDaystresold;
  let wellKnownWords;
  const todayDate = new Date();
  const millisecondsInDay =  1000 * 60 * 60 * 24;
  if (arguments.length == 1) {
    tresold1 = tres1;
    wellKnownWords = Object.keys(initialVocabulary).filter((key) => wordStatisticList[key].rightAnswerQueue >= tresold1);
  } else if (arguments.length == 2) {
    tresold1 = tres1;
    passDaystresold = var2;
    wellKnownWords = keys.filter((key) => {
      const rightAnswerQueue = wordStatisticList[key].rightAnswerQueue;
      let dateStrFormat;
      let rightAnswerDate;
      let passDays;
      if (wordStatisticList[key].rightAnswerDate) {
        dateStrFormat = wordStatisticList[key].rightAnswerDate.split('.').reverse().join();
        rightAnswerDate = new Date(dateStrFormat);
        passDays = Math.floor((todayDate - rightAnswerDate) / millisecondsInDay);
      } else {
        passDays = passDaystresold + 1;
      }
      return rightAnswerQueue >= tresold1 && passDays <= passDaystresold;
    });
  } else {
    tresold1 = tres1 || 10;
    tresold2 = var2 || 3;
    passDaystresold = var3 || 14;
    wellKnownWords = keys.filter((key) => {
      const rightAnswerQueue = wordStatisticList[key].rightAnswerQueue;
      let dateStrFormat;
      let rightAnswerDate;
      let passDays;
      if (wordStatisticList[key].rightAnswerDate) {
        dateStrFormat = wordStatisticList[key].rightAnswerDate.split('.').reverse().join();
        rightAnswerDate = new Date(dateStrFormat);
        passDays = Math.floor((todayDate - rightAnswerDate) / millisecondsInDay);
      } else {
        passDays = passDaystresold + 1;
      }
      return rightAnswerQueue >= tresold1 || rightAnswerQueue >= tresold2 && passDays <= passDaystresold;
    });
  }
  return wellKnownWords;
}

function showMenu() {
  menu.classList.toggle('display_block');
}

function showSettings() {
  settingsContainer.classList.toggle('hidden');
}

function showSignInForm() {
  signInContainer.classList.toggle('hidden');
}

function showGetLocalStorageTextarea() {
  getLocalstorageTextarea.innerText = JSON.stringify(localStorage);
  getLocalstorageContainer.classList.toggle('hidden');
}

function showSetLocalStorageTextarea() {
  setLocalstorageContainer.classList.toggle('hidden');
}

function closeSettings(e) {
  if (e.target != settings && !settings.contains(e.target)) {
    settingsContainer.classList.toggle('hidden');
  }
}

function closeSignInForm(e) {
  if (typeof(e) == Boolean || e.target != autorisationForm && !autorisationForm.contains(e.target)) {
    signInContainer.classList.toggle('hidden');
  }
}

function closeGetLocalstorageTextarea(e) {
  if (e.target != getLocalstorageTextarea && !getLocalstorageTextarea.contains(e.target)) {
    getLocalstorageContainer.classList.toggle('hidden');
  }
}

function closeSetLocalstorageTextarea(e) {
  if (e.target != setLocalStorageForm && !setLocalStorageForm.contains(e.target)) {
    setLocalstorageContainer.classList.toggle('hidden');
  }
}

function signIn(e) {
  e.preventDefault();
  const email = emailInput.value.trim();
  const password = passwordInput.value;
  if (!emailInput.checkValidity()) {
    alert('Введите корректный адрес электронной почты.');
    return;
  }
  if (password.length < 6) {
    alert('Пароль должен содержать не менее 6 символов.');
    return;
  }
  autoriseUser({ email, password });
  // o.auth.signInWithPassword({ email, password });
}

async function autoriseUser({ email, password }) {
  try {
    const { data, error } = await o.auth.signInWithPassword({ email, password });
    if (error) throw error;
    // console.log('Пользователь вошёл:', data.user);
    closeSignInForm(true);
    return data;
  } catch (e) {
    throw e;
  }
}

// async function autoriseUser({ email, password }) {
//   await supabase.auth.signInWithPassword({ email, password });
// }



function closeMenu(e) {
  if (e.target != btnMenu) {
    if (menu.classList.contains('display_block')) {
      menu.classList.remove('display_block');
    }
  }
}

function deleteBookmarks() {
  let confirmed = false;
  confirmed = confirm('Вы действительно хотите очистить все закладки?');
  if (confirmed) {
    repeatWords = new Set();
  }
  if (objRepeat.stateTurnedOn) {
    if (repeatWords.size == 0){
      repeatToggle();
    }
  }
}

function enableSchemeChoice() {
  if (optionSchemeChoice.checked) {
    schemeInputsArr.forEach((item, i) => {
      item.disabled = false;
    });
    schemeInputsArr[lastSchemeIndex].checked = true;
    state = new SchemeDecoratedState(state);
  } else {
    defaultSchemeInput.checked = true;
    schemeInputsArr.forEach((item, i) => {
      item.disabled = true;
    });
    if (state instanceof SchemeDecoratedState) {
      state = state.inicialObj;
    }
  }
}

function changeLastSchemeIndex() {
  const arr = Array.from(schemeInputsArr);
  let i = 0;
  while (arr[i].checked == false) {
    i++;
  }
  lastSchemeIndex = i;
}

let debugging = {
  checkreset: function (arr) {
    let array = arr || todayFailWords;
    if (!arr) {
      console.log('Check reset of rightAnswerQueue for todayFailWords');
    }
    array.forEach((el) => console.log(el + ": " + wordStatisticList[el].rightAnswerQueue));
  },
  isWellKnown (arg) {
    function checkForEl(el) {
      const obj = {};
      let res = 'InProgress';
      const passDays = Math.floor((new Date() - new Date((wordStatisticList[el].rightAnswerDate || '1900').split('.').reverse().join('.'))) / (1000 * 60 * 60 * 24));
      if (wordStatisticList[el].rightAnswerQueue >= 10 || wordStatisticList[el].rightAnswerQueue >= 10 && passDays >= 14) {
        res = 'Wellknown';
      }
      obj[el] = res;
      return obj;
    }
    if (typeof arg == 'string') {
      return checkForEl(arg);
    } else if (arg instanceof Array) {
      return arg.map(el => checkForEl(el));
    } else if (arg instanceof Set) {
      return [...arg].map(el => checkForEl(el));
    }
  },
  getWordsStatistic (arg) {
    function getForEl(el) {
      const obj = {};
      let passDays = 'undefined';
      if (wordStatisticList[el].rightAnswerDate) {
        passDays = String(Math.floor((new Date() - new Date((wordStatisticList[el].rightAnswerDate).split('.').reverse().join('.'))) / (1000 * 60 * 60 * 24)));
      }
      obj[el] = wordStatisticList[el].rightAnswerQueue + '; ' + passDays;
      return obj;
    }
    if (typeof arg == 'string') {
      return getForEl(arg);
    } else if (arg instanceof Array) {
      return arg.map(el => getForEl(el));
    } else if (arg instanceof Set) {
      return [...arg].map(el => getForEl(el));
    }
  },
  increaseRightAnswerQueue(arg) {
    function setForEl(el) {
      wordStatisticList[el].rightAnswerQueue++;
      if (+qtyStudied.innerText != getWellknownWords(10).length){
        qtyStudied.innerText = getWellknownWords(10).length
      }
      const moreThanThreeTimesSequence = getWellknownWords(3).length;
      const calcQtyRepeated = moreThanThreeTimesSequence - getWellknownWords(10).length;
      if (+qtyRepeated.innerText != calcQtyRepeated){
        qtyRepeated.innerText = calcQtyRepeated;
      }
      const calcQtyStartedLearning = getWellknownWords(1).length - moreThanThreeTimesSequence;
      if (+qtyStartedLearning.innerText != calcQtyStartedLearning){
        qtyStartedLearning.innerText = calcQtyStartedLearning;
      }
      wordStatisticList[el].rightAnswerDate = new Date().toLocaleDateString();
      return getWordsStatistic(el);
    }
    if (typeof arg == 'string') {
      return setForEl(arg);
    } else if (arg instanceof Array) {
      return arg.map(el => setForEl(el));
    } else if (arg instanceof Set) {
      return [...arg].map(el => setForEl(el));
    }
  },
  introduce(fun) {
    console.log(fun.name);
    let variables = {};
    variables.count = count;
    variables.autoModeControl = {};
    variables.autoModeControl.countDown = autoModeControl.countDown;
    variables.autoModeControl.direction = autoModeControl.direction;
    variables.autoModeControl.scheme = autoModeControl.scheme.slice();
    variables.autoModeControl.start = autoModeControl.start;
    variables.autoModeControl.qty = autoModeControl.qty;
    variables.autoModeControl.fin = autoModeControl.fin;
    console.log(variables);
  }
}

function stringToDate(str) {
  return new Date(str.split('.').reverse().join())
}
function getInProgressWords(tresMin, tresMax, passDays) {
  const tresoldMin = tresMin || 3;
  const tresoldMax = tresMax || 10;
  const term = passDays || 14;
  return keys.filter(el => wordStatisticList[el].rightAnswerQueue >= tresoldMin && wordStatisticList[el].rightAnswerQueue < tresoldMax && ((today - stringToDate(wordStatisticList[el].rightAnswerDate)) / millisecondsInDay) > term);
}

const today = new Date();
const millisecondsInDay =  1000 * 60 * 60 * 24;

// globalThis.today = today;
// globalThis.stringToDate = stringToDate;
// globalThis.millisecondsInDay = millisecondsInDay;
// globalThis.getInProgressWords = getInProgressWords;
// globalThis.wordStatisticList = wordStatisticList;
// globalThis.__debug = {
//   get wordStatisticList() {
//     return wordStatisticList;
//   },
//   get todaySuccessWords() {
//     return todaySuccessWords;
//   },
//   get repeatWords() {
//     return repeatWords;
//   },
//   get lastFailWords() {
//     return lastFailWords;
//   },
//   get answer() {
//     return answer;
//   },
//   get keys() {
//     return keys;
//   },
//   delay,
//   get todayFailWords() {
//     return todayFailWords;
//   },
//   get debugging() {
//     return debugging;
//   },
//   getWellknownWords,
// };

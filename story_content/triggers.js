function ExecuteScript(strId)
{
  switch (strId)
  {
      case "6nisGMNVJ3y":
        Script1();
        break;
      case "6HWyWOaoUfV":
        Script2();
        break;
      case "5gN7Zhtrpq6":
        Script3();
        break;
  }
}

window.InitExecuteScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
var getKeyDown = player.getKeyDown;
var keydown = player.keydown;
var keyup = player.keyup;
window.Script1 = function()
{
  player.once(() => {
const target = object('6KJXVY7kml9');
const duration = 1250;
const easing = 'ease-out';
const id = '5e9Xzazq2Yi';
const shakeAmount = 5;
const delay = 2542;
addToTimeline(
target.animate(
[ {translate: '0 0' }, 
{translate: `-${shakeAmount}px 0` }, 
{translate: '0 0' }, 
{translate: `${shakeAmount}px 0` }, 
{translate: '0 0' }, 
{translate: `-${shakeAmount}px 0` }, 
{translate: '0 0' } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script2 = function()
{
  player.once(() => {
const target = object('6nkp4BgYNnr');
const duration = 1250;
const easing = 'ease-out';
const id = '5gDfaLVnJ6j';
const shrinkAmount = 0.3;
const delay = 8771;
addToTimeline(
target.animate(
[ {scale: `${1 - shrinkAmount}` } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script3 = function()
{
  player.once(() => {
const target = object('5esERzH6TiM');
const duration = 1250;
const easing = 'ease-out';
const id = '6Iszz0eFCQv';
const shrinkAmount = 0.3;
const delay = 14625;
addToTimeline(
target.animate(
[ {scale: `${1 - shrinkAmount}` } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

};

const buttonColors=["red", "blue", "green", "yellow"];
var gamePattern=[];
const sounds=["sounds/red.mp3", "sounds/blue.mp3", "sounds/green.mp3", "sounds/yellow.mp3", "sounds/wrong.mp3"];
var userClickedPattern=[];
const map={"red":0, "blue":1, "green":2, "yellow":3};
var level=0;
var numberOfClicks=0;
function nextSequence()
{
        numberOfClicks=0;
        userClickedPattern=[];
        var i=Math.floor(Math.random()*4);
        var randomColor=buttonColors[i];
        gamePattern.push(randomColor);
        playSound(sounds[i]);
        animatePress(randomColor);
        level++;
        $("h1").text("Level "+level);
}
$(".btn").click(function(){clickHandler(this.id);});
function clickHandler(userChosenColor)
{
        if(level===0 || numberOfClicks>=level) return;
        numberOfClicks++;
        userClickedPattern.push(userChosenColor);
        playSound(sounds[map[userChosenColor]]);
        animatePress(userChosenColor);
        if(checkAnswer());
        else
        {
                wrongAnswered();
                return;
        }
        if(numberOfClicks===level)
        {
                setTimeout(nextSequence, 1000);
        }
}
function playSound(name)
{
        var aud=new Audio(name);
        aud.play();
}
function animatePress(currentColor)
{
        $("#"+currentColor).addClass("pressed");
        setTimeout(function(){$("#"+currentColor).removeClass("pressed");},100);
}
$(document).keydown(function(event){handleKeyPress(event.key);});
function handleKeyPress(key)
{
        if(level===0 && /^[a-z0-9]$/i.test(key)) nextSequence();
}
function checkAnswer()
{
        for(var i=0; i<userClickedPattern.length; i++)
        {
                if(userClickedPattern[i]!=gamePattern[i]) return false;
        }
        return true;
}
function wrongAnswered()
{
        $("h1").text("Press An Alphanumeric Key to Retry");
        level=0;
        gamePattern=[];
        userClickedPattern=[];
        numberOfClicks=0;
        playSound(sounds[4]);
        $("body").css('background-color', 'red');
        setTimeout(function(){$("body").css('background-color', '#011F3F');}, 100);
}
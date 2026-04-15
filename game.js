var gamePattern = [];
var userClickedPattern = [];
var buttonColours = ["red", "blue", "green", "yellow"];
var level = "0";
var started = false;

$(document).keypress(function() {
  if (!started) {
	$("h1").text("Level "+level);
    nextSequence();
    started = true;
  }
});

function playSound(name){
	var sound = new Audio("sounds/" + name + ".mp3");
	sound.play();
}

function animatePress(currentColor){
	$("#"+currentColor).addClass("pressed");
	setTimeout(function(){
		$("#"+currentColor).removeClass("pressed")
	}, 200);
}

function nextSequence(){
	var randomNumber = Math.floor(Math.random()*4);
	var randomChosenColour = buttonColours[randomNumber];
	gamePattern.push(randomChosenColour);
	
	$("#"+randomChosenColour).fadeIn(100).fadeOut(100).fadeIn(100);
	playSound(randomChosenColour);
	level++;
	$("h1").text("Level "+level);
	userClickedPattern = [];
}

$(".btn").on("click", function(event){
	var userChosenColour = event.currentTarget.id;
	userClickedPattern.push(userChosenColour);
	console.log(userClickedPattern);
	playSound(userChosenColour);
	animatePress(userChosenColour);
	checkAnswer(userClickedPattern.length-1);
})

function checkAnswer(currentLevel){
	if(gamePattern[currentLevel] === userClickedPattern[currentLevel]){
		console.log("right");
		if(currentLevel+1 === gamePattern.length){
			setTimeout(nextSequence(), 5000);
		}
	}else{
		playSound("wrong");
		$("body").addClass("game-over");
		setTimeout(function(){
			$("body").removeClass("game-over");
		},100);
		$("h1").text("Game Over, Press Any Key to Restart");
		startOver();
	}
}

function startOver(){
	level="0";
	gamePattern = [];
	userClickedPattern = [];
	started = false
}
// This is a one scene game, this is the main scene

class mainScene {
   
    preload() {
        // This method is called once at the beginning
        // It will load all the assets, like sprites and sounds

        //parameters: name of the sprite, path of the image

        this.load.image('player', 'assets/naruto.png');
        this.load.image('ramen', 'assets/ramen1.png');

        // Store score in variable, init at 0

        this.score = 0;

        //style of text
        let style = { font: '20px Arial', fill: '#fff' };

        //display score in top left corner
        //parameters: x pos, y pos, text, style

        this.scoreText = this.add.text(20, 20, 'score: ' + this.score, style);
    }
    
    create() {
        // This method is also called only one time, after preload()
        // It will init the scene, like the starting sprite positions

        //params: x pos, y pos, name
        this.player = this.physics.add.sprite(800, 800, 'player');
        this.ramen = this.physics.add.sprite(300, 300, 'ramen');

        this.arrow = this.input.keyboard.createCursorKeys();

    }
       

    update() {

        //If player and coin overlap

        if (this.physics.overlap(this.player, this.ramen)) {
            // Call hit()
            this.hit();
        }

        // This method is called 60 times per second after create()
        // It handles game logic such as combat and movements
         
        // Horizontal Movements
        if (this.arrow.right.isDown) {
            // If the right arrow is pressed, move to the right
            this.player.x += 3;
        } else if (this.arrow.left.isDown) {
            // If the left arrow is pressed, move left
            this.player.x -= 3;
        }
        // Do the same for vertical movements
        if (this.arrow.down.isDown) {
            this.player.y += 3;
        } else if (this.arrow.up.isDown) {
            this.player.y -= 3;
        }
    }

    hit() {
        // Change the x and y position of the ramen at random

        this.ramen.x = Phaser.Math.Between(100, 600);
        this.ramen.y = Phaser.Math.Between(100, 300);

        // Increment the score by 10
        this.score += 10;

        // Display the updated score on the screen
        this.scoreText.setText('score: ' + this.score);

        //Create a new tween
        this.tweens.add({
            targets: this.player, // on the player
            duration: 200, // for 200ms
            scaleX: 1.2, // scale vertically by 20%
            scaleY: 1.2, // and scale horizontally by 20%
            yoyo: true, // at the end, go back to original state
        });

    }

}



new Phaser.Game({
    width: 1750, // Width of the game in pixels
    height: 1350, // Height of the game in pixels
    backgroundColor: '#3498db', // Self explanatory lol
    scene: mainScene, // The name of the scene
    physics: { default: 'arcade' }, // The physics engine we use
    parent: 'game', // Create the game inside the <div id="game">
})

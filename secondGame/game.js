class exampleScene extends Phaser.Scene {
    ball;
    preload() {
    //     this.load.setBaseURL(
    //   "https://mdn.github.io/shared-assets/images/examples/2D_breakout_game_Phaser",
    // );
        this.load.image('ball', 'img1/ball.png');
    }

    create() {
        this.ball = this.add.sprite(50, 50, "ball");
        this.physics.add.existing(this.ball);
        this.ball.body.setVelocity(150, 150);
        this.ball.body.setCollideWorldBounds(true, 
            1, 1);
    }

    update() {
        this.ball.x += 1;
        this.ball.y += 1;
    }
}

const config = {
    type: Phaser.CANVAS,
    width: 480,
    height: 320,
    scene: exampleScene,
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
    },
    backgroundColor: '#eeeeee',
    physics: {
        default: "arcade",
    },
};

const game = new Phaser.Game(config);
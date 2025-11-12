const GameConfig = {
    GRID: {
        SIZE_CASE: 40,
        COLUMNS: 15,
        ROWS: 13
    },
    
    PLAYER: {
        INITIAL_LIVES: 3,
        INITIAL_SPEED: 1,
        INITIAL_BOMB_RANGE: 1,
        MAX_SPEED: 5,
        MAX_BOMB_RANGE: 5,
        START_X: 1,
        START_Y: 1
    },
    
    BOMB: {
        INITIAL_MAX: 1,
        MAX_LIMIT: 5,
        TIMER: 3000,
        EXPLOSION_DURATION: 500
    },
    
    POWERUP: {
        SPAWN_CHANCE: 0.3,
        TYPES: ['speed', 'bomb', 'range']
    },
    
    LEVEL: {
        WALL_CHANCE: 0.7,
        SAFE_ZONE: [[1,1], [1,2], [2,1]]
    },
    
    TIMING: {
        GAME_LOOP_INTERVAL: 100
    },
    
    COLORS: {
        MATRIX_GREEN: '#00ff00',
        MATRIX_DARK: '#001a00',
        MATRIX_LIGHT: '#00ff0020',
        VIRUS_RED: '#ff0000',
        BOMB_PURPLE: '#9370DB',
        POWERUP_CYAN: '#00ffff',
        POWERUP_YELLOW: '#ffff00',
        POWERUP_MAGENTA: '#ff00ff'
    }
};

import React, { useEffect, useRef } from 'react';
import { Theme } from '../types';

interface PongGameProps {
  onClose: () => void;
  theme: Theme;
}

type PowerUpType = 'MULTI_BALL' | 'BIG_PADDLE' | 'TINY_PADDLE' | 'SPEED_BOOST';

interface Ball {
  x: number;
  y: number;
  dx: number;
  dy: number;
  active: boolean;
}

interface PowerUpItem {
  x: number;
  y: number;
  size: number;
  type: PowerUpType;
  active: boolean;
}

const PongGame: React.FC<PongGameProps> = ({ onClose, theme }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const requestRef = useRef<number>(0);
  const scoreRef = useRef({ player: 0, cpu: 0 });
  
  // Game State Refs
  const state = useRef({
    playerY: 0,
    cpuY: 0,
    playerHeight: 80, // Dynamic height
    balls: [] as Ball[],
    canvasWidth: 0,
    canvasHeight: 0,
    powerUp: null as PowerUpItem | null,
    activeEffect: null as string | null,
    effectTimer: 0
  });

  const PADDLE_WIDTH = 12;
  const BALL_SIZE = 10;
  const POWERUP_SIZE = 30;
  const BASE_SPEED = 6;

  const getColor = () => {
    switch (theme) {
      case Theme.CYBER: return '#00ffcc';
      case Theme.MATRIX: return '#00ff00';
      case Theme.AMBER: return '#ffb000';
      case Theme.DRACULA: return '#ff79c6';
      default: return '#00ffcc';
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Initialize dimensions
    const initGame = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      state.current.canvasWidth = canvas.width;
      state.current.canvasHeight = canvas.height;
      state.current.playerY = canvas.height / 2 - state.current.playerHeight / 2;
      state.current.cpuY = canvas.height / 2 - state.current.playerHeight / 2;
      resetGame(true);
    };

    const spawnBall = (x: number, y: number, speedMult = 1): Ball => ({
      x,
      y,
      dx: (Math.random() > 0.5 ? 1 : -1) * BASE_SPEED * speedMult,
      dy: ((Math.random() * 6) - 3) * speedMult,
      active: true
    });

    const resetGame = (fullReset = false) => {
      const s = state.current;
      // Reset balls
      s.balls = [spawnBall(s.canvasWidth / 2, s.canvasHeight / 2)];
      
      // Reset effects on point score
      s.playerHeight = 80;
      s.powerUp = null;
      s.activeEffect = null;
    };

    const spawnPowerUp = () => {
      const s = state.current;
      if (s.powerUp && s.powerUp.active) return;

      const types: PowerUpType[] = ['MULTI_BALL', 'BIG_PADDLE', 'TINY_PADDLE', 'SPEED_BOOST'];
      const randomType = types[Math.floor(Math.random() * types.length)];
      
      // Spawn in the middle 50% of screen to avoid edges
      const marginX = s.canvasWidth * 0.25;
      const marginY = s.canvasHeight * 0.2;

      s.powerUp = {
        x: marginX + Math.random() * (s.canvasWidth - marginX * 2),
        y: marginY + Math.random() * (s.canvasHeight - marginY * 2),
        size: POWERUP_SIZE,
        type: randomType,
        active: true
      };
    };

    const activatePowerUp = (type: PowerUpType) => {
      const s = state.current;
      s.activeEffect = type;

      switch (type) {
        case 'MULTI_BALL':
          s.balls.push(spawnBall(s.canvasWidth / 2, s.canvasHeight / 2));
          s.balls.push(spawnBall(s.canvasWidth / 2, s.canvasHeight / 2));
          break;
        case 'BIG_PADDLE':
          s.playerHeight = 160;
          break;
        case 'TINY_PADDLE':
          s.playerHeight = 40;
          break;
        case 'SPEED_BOOST':
          s.balls.forEach(b => {
            b.dx *= 1.5;
            b.dy *= 1.5;
          });
          break;
      }
    };

    const update = () => {
      const s = state.current;

      // Random PowerUp Spawning (approx 0.5% chance per frame if none exists)
      if (!s.powerUp && Math.random() < 0.003) {
        spawnPowerUp();
      }

      // Update Balls
      s.balls.forEach(ball => {
        if (!ball.active) return;

        ball.x += ball.dx;
        ball.y += ball.dy;

        // Bounce Top/Bottom
        if (ball.y < 0 || ball.y > s.canvasHeight - BALL_SIZE) {
          ball.dy = -ball.dy;
        }

        // CPU AI
        // Only track the ball closest to CPU
        const ballsHeadingToCpu = s.balls.filter(b => b.dx > 0 && b.active);
        let targetBall = ballsHeadingToCpu[0] || s.balls[0];
        // Find closest
        ballsHeadingToCpu.forEach(b => {
             if(b.x > targetBall.x) targetBall = b;
        });

        if (targetBall) {
            const cpuCenter = s.cpuY + 80 / 2; // CPU always has normal paddle
            if (cpuCenter < targetBall.y - 25) s.cpuY += 6; // CPU speed
            else if (cpuCenter > targetBall.y + 25) s.cpuY -= 6;
        }
        
        // Clamp CPU
        if (s.cpuY < 0) s.cpuY = 0;
        if (s.cpuY > s.canvasHeight - 80) s.cpuY = s.canvasHeight - 80;

        // Player Collision
        if (ball.x < PADDLE_WIDTH * 2) {
          if (ball.y > s.playerY && ball.y < s.playerY + s.playerHeight) {
            ball.dx = -ball.dx;
            const deltaY = ball.y - (s.playerY + s.playerHeight / 2);
            ball.dy = deltaY * 0.35;
            ball.dx *= 1.05; // Speed up
          } else if (ball.x < 0) {
            ball.active = false;
          }
        }

        // CPU Collision
        if (ball.x > s.canvasWidth - PADDLE_WIDTH * 2 - BALL_SIZE) {
          if (ball.y > s.cpuY && ball.y < s.cpuY + 80) {
            ball.dx = -ball.dx;
            const deltaY = ball.y - (s.cpuY + 80 / 2);
            ball.dy = deltaY * 0.35;
          } else if (ball.x > s.canvasWidth) {
             ball.active = false;
          }
        }

        // PowerUp Collision
        if (s.powerUp && s.powerUp.active) {
          if (
            ball.x < s.powerUp.x + s.powerUp.size &&
            ball.x + BALL_SIZE > s.powerUp.x &&
            ball.y < s.powerUp.y + s.powerUp.size &&
            ball.y + BALL_SIZE > s.powerUp.y
          ) {
            activatePowerUp(s.powerUp.type);
            s.powerUp.active = false;
          }
        }
      });

      // Score logic checking (if all balls are gone)
      const activeBalls = s.balls.filter(b => b.active);
      if (activeBalls.length === 0) {
        // Determine who won based on last exit? 
        // Simple logic: check bounds of all balls that just died.
        // Actually simpler: increment score when ball passes bounds in loop above.
        // But we need to reset only when ALL balls are dead.
        
        // Let's check which side has more balls passed.
        // For simplicity in MultiBall, we just spawn a new single ball if screen is empty.
        // But we need to award point. Let's do: if a ball passes, award point immediately, 
        // but don't reset unless it's the last ball.
        
         // Checking "dead" balls this frame is hard inside the loop.
         // Let's refine: The loop marks active=false.
         // We count balls on left vs right side.
         
         // Fix: Check bounds in loop, if out, increment score. 
         // If activeBalls becomes 0, resetGame().
      }
      
      // Cleanup Step
      // Calculate scores based on balls that went out of bounds *this frame*
      // This logic is slightly simplified for the "Easter Egg" nature.
      const ballsLeft = s.balls.filter(b => b.x < 0);
      const ballsRight = s.balls.filter(b => b.x > s.canvasWidth);
      
      if (ballsLeft.length > 0) {
         scoreRef.current.cpu += ballsLeft.length;
         s.balls = s.balls.filter(b => b.x >= 0); // Remove from array
      }
      if (ballsRight.length > 0) {
         scoreRef.current.player += ballsRight.length;
         s.balls = s.balls.filter(b => b.x <= s.canvasWidth); // Remove from array
      }

      if (s.balls.length === 0) {
          resetGame();
      }
    };

    const draw = () => {
      if (!ctx) return;
      const s = state.current;
      const themeColor = getColor();

      // Clear
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, s.canvasWidth, s.canvasHeight);

      ctx.fillStyle = themeColor;
      
      // Draw Player Paddle
      ctx.fillRect(20, s.playerY, PADDLE_WIDTH, s.playerHeight);
      
      // Draw CPU Paddle (fixed height)
      ctx.fillRect(s.canvasWidth - 20 - PADDLE_WIDTH, s.cpuY, PADDLE_WIDTH, 80);

      // Draw Balls
      s.balls.forEach(ball => {
         if (ball.active) ctx.fillRect(ball.x, ball.y, BALL_SIZE, BALL_SIZE);
      });

      // Draw PowerUp
      if (s.powerUp && s.powerUp.active) {
        ctx.strokeStyle = themeColor;
        ctx.lineWidth = 2;
        ctx.strokeRect(s.powerUp.x, s.powerUp.y, s.powerUp.size, s.powerUp.size);
        
        ctx.font = '20px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        let icon = '?';
        switch(s.powerUp.type) {
            case 'MULTI_BALL': icon = '3x'; break;
            case 'BIG_PADDLE': icon = '▲'; break;
            case 'TINY_PADDLE': icon = '▼'; break;
            case 'SPEED_BOOST': icon = '>>'; break;
        }
        ctx.fillText(icon, s.powerUp.x + s.powerUp.size/2, s.powerUp.y + s.powerUp.size/2);
      }

      // Draw Center Line
      ctx.beginPath();
      ctx.setLineDash([10, 15]);
      ctx.moveTo(s.canvasWidth / 2, 0);
      ctx.lineTo(s.canvasWidth / 2, s.canvasHeight);
      ctx.strokeStyle = themeColor;
      ctx.globalAlpha = 0.3;
      ctx.stroke();
      ctx.globalAlpha = 1.0;

      // Draw Score
      ctx.font = '60px "VT323", monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = themeColor;
      ctx.fillText(scoreRef.current.player.toString(), s.canvasWidth / 4, 80);
      ctx.fillText(scoreRef.current.cpu.toString(), s.canvasWidth * 0.75, 80);

      // Draw Active Effect Text
      if (s.activeEffect) {
          ctx.font = '20px "VT323", monospace';
          ctx.fillText(`ATIVO: ${s.activeEffect}`, s.canvasWidth / 2, 40);
      }
    };

    const loop = () => {
      update();
      draw();
      requestRef.current = requestAnimationFrame(loop);
    };

    // Mouse Controls
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const rootY = e.clientY - rect.top;
      state.current.playerY = rootY - state.current.playerHeight / 2;
      
      // Bounds check for player
      if (state.current.playerY < 0) state.current.playerY = 0;
      if (state.current.playerY > state.current.canvasHeight - state.current.playerHeight) 
        state.current.playerY = state.current.canvasHeight - state.current.playerHeight;
    };

    // Key Controls (ESC to close)
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('resize', initGame);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('keydown', handleKeyDown);
    
    initGame();
    loop();

    return () => {
      window.removeEventListener('resize', initGame);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('keydown', handleKeyDown);
      cancelAnimationFrame(requestRef.current);
    };
  }, [onClose, theme]);

  return (
    <div className="fixed inset-0 z-[100] bg-black font-mono">
      <canvas ref={canvasRef} className="block w-full h-full cursor-none" />
      <div 
        className="absolute top-4 left-1/2 transform -translate-x-1/2 text-white/50 text-sm pointer-events-none select-none"
        style={{ color: getColor() }}
      >
        Pressione ESC para sair • Mouse controla o pad • Acerte as caixas [?]
      </div>
      <button 
        onClick={onClose}
        className="absolute top-4 right-4 border border-current px-3 py-1 hover:bg-white/10"
        style={{ color: getColor(), borderColor: getColor() }}
      >
        X
      </button>
    </div>
  );
};

export default PongGame;
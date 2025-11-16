import React from 'react';
import { SoccerBallIcon } from './icons/SoccerBallIcon';

const FALLING_BALL_COUNT = 15;
const SHOOTING_STAR_COUNT = 5;


export const SoccerEffects: React.FC = () => {
    return (
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
             {/* Falling Balls */}
            {Array.from({ length: FALLING_BALL_COUNT }).map((_, i) => {
                const style = {
                    left: `${Math.random() * 100}vw`,
                    animationDuration: `${Math.random() * 5 + 5}s`, // 5 to 10 seconds
                    animationDelay: `${Math.random() * 5}s`, // 0 to 5 seconds delay
                    width: `${Math.random() * 20 + 10}px`, // 10px to 30px size
                    height: `${Math.random() * 20 + 10}px`,
                };
                return (
                    <div key={`fall-${i}`} className="soccer-ball" style={style}>
                        <SoccerBallIcon />
                    </div>
                );
            })}
            {/* Shooting Stars */}
            {Array.from({ length: SHOOTING_STAR_COUNT }).map((_, i) => {
                 const style = {
                    top: `${Math.random() * 100}vh`,
                    animationDuration: `${Math.random() * 3 + 2}s`, // 2 to 5 seconds
                    animationDelay: `${Math.random() * 10}s`, // 0 to 10 seconds delay
                    width: `${Math.random() * 25 + 15}px`, // 15px to 40px
                    height: `${Math.random() * 25 + 15}px`,
                };
                return (
                    <div key={`shoot-${i}`} className="shooting-star" style={style}>
                        <SoccerBallIcon />
                    </div>
                );
            })}
        </div>
    );
};
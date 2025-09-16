'use client';

import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { GameState, Player, Floor, Room, BossChallenge } from '../types/game';

// Initial game state
const initialPlayer: Player = {
  id: '1',
  name: 'Eco Explorer',
  level: 1,
  xp: 0,
  xpToNextLevel: 100,
  ecoPoints: 0,
  currentFloor: 1,
  unlockedFloors: [1],
  avatar: {
    id: 'basic',
    name: 'Eco Explorer',
    color: '#4ade80',
    accessories: [],
    title: 'Novice'
  },
  badges: [],
  streak: 0
};

const initialGameState: GameState = {
  player: initialPlayer,
  currentFloor: null,
  currentRoom: null,
  floors: [],
  isInBossBattle: false,
  isInEcoClassroom: false,
  nearbyPlayers: []
};

// Game actions
type GameAction =
  | { type: 'SET_PLAYER'; payload: Player }
  | { type: 'ADD_XP'; payload: number }
  | { type: 'ADD_ECO_POINTS'; payload: number }
  | { type: 'LEVEL_UP' }
  | { type: 'UNLOCK_FLOOR'; payload: number }
  | { type: 'COMPLETE_ROOM'; payload: string }
  | { type: 'COMPLETE_FLOOR'; payload: number }
  | { type: 'SET_CURRENT_FLOOR'; payload: Floor }
  | { type: 'SET_CURRENT_ROOM'; payload: Room }
  | { type: 'START_BOSS_BATTLE' }
  | { type: 'END_BOSS_BATTLE' }
  | { type: 'JOIN_ECO_CLASSROOM' }
  | { type: 'LEAVE_ECO_CLASSROOM' }
  | { type: 'ADD_BADGE'; payload: any }
  | { type: 'UPDATE_STREAK'; payload: number };

// Game reducer
function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'SET_PLAYER':
      return { ...state, player: action.payload };
    
    case 'ADD_XP':
      const newXP = state.player.xp + action.payload;
      const newLevel = Math.floor(newXP / 100) + 1;
      const xpToNextLevel = (newLevel * 100) - newXP;
      
      return {
        ...state,
        player: {
          ...state.player,
          xp: newXP,
          level: newLevel,
          xpToNextLevel: xpToNextLevel
        }
      };
    
    case 'ADD_ECO_POINTS':
      return {
        ...state,
        player: {
          ...state.player,
          ecoPoints: state.player.ecoPoints + action.payload
        }
      };
    
    case 'LEVEL_UP':
      return {
        ...state,
        player: {
          ...state.player,
          level: state.player.level + 1,
          xpToNextLevel: (state.player.level + 1) * 100 - state.player.xp
        }
      };
    
    case 'UNLOCK_FLOOR':
      const newUnlockedFloors = [...state.player.unlockedFloors, action.payload];
      return {
        ...state,
        player: {
          ...state.player,
          unlockedFloors: newUnlockedFloors
        }
      };
    
    case 'COMPLETE_ROOM':
      return {
        ...state,
        floors: state.floors.map(floor => ({
          ...floor,
          rooms: floor.rooms.map(room => 
            room.id === action.payload 
              ? { ...room, isCompleted: true }
              : room
          )
        }))
      };
    
    case 'COMPLETE_FLOOR':
      return {
        ...state,
        floors: state.floors.map(floor => 
          floor.id === action.payload 
            ? { ...floor, isCompleted: true }
            : floor
        ),
        player: {
          ...state.player,
          currentFloor: action.payload + 1
        }
      };
    
    case 'SET_CURRENT_FLOOR':
      return { ...state, currentFloor: action.payload };
    
    case 'SET_CURRENT_ROOM':
      return { ...state, currentRoom: action.payload };
    
    case 'START_BOSS_BATTLE':
      return { ...state, isInBossBattle: true };
    
    case 'END_BOSS_BATTLE':
      return { ...state, isInBossBattle: false };
    
    case 'JOIN_ECO_CLASSROOM':
      return { ...state, isInEcoClassroom: true };
    
    case 'LEAVE_ECO_CLASSROOM':
      return { ...state, isInEcoClassroom: false };
    
    case 'ADD_BADGE':
      return {
        ...state,
        player: {
          ...state.player,
          badges: [...state.player.badges, action.payload]
        }
      };
    
    case 'UPDATE_STREAK':
      return {
        ...state,
        player: {
          ...state.player,
          streak: action.payload
        }
      };
    
    default:
      return state;
  }
}

// Create context
const GameContext = createContext<{
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
} | null>(null);

// Provider component
export function GameProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, initialGameState);

  // Load game state from localStorage on mount
  useEffect(() => {
    const savedState = localStorage.getItem('ecoverse-game-state');
    if (savedState) {
      try {
        const parsedState = JSON.parse(savedState);
        dispatch({ type: 'SET_PLAYER', payload: parsedState.player });
      } catch (error) {
        console.error('Failed to load game state:', error);
      }
    }
  }, []);

  // Save game state to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('ecoverse-game-state', JSON.stringify(state));
  }, [state]);

  return (
    <GameContext.Provider value={{ state, dispatch }}>
      {children}
    </GameContext.Provider>
  );
}

// Custom hook to use game context
export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
}

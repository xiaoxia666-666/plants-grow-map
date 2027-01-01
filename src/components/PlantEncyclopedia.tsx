import React, { useState, useEffect } from 'react';

import './PlantEncyclopedia.css';

interface Plant {
  id: number;
  name: string;
  stages: {
    name: string;
    description: string;
    color: string;
    duration: string;
  }[];
}



const PlantEncyclopedia: React.FC = () => {
  const [plants, setPlants] = useState<Plant[]>([
    {
      id: 1,
      name: '番茄',
      stages: [
        { name: '种子期', description: '种子发芽阶段', color: '#4CAF50', duration: '7-14天' },
        { name: '生长期', description: '茎叶快速生长', color: '#8BC34A', duration: '30-45天' },
        { name: '成熟期', description: '成熟收获阶段', color: '#FFC107', duration: '45-60天' }
      ]
    },
    {
      id: 2,
      name: '水稻',
      stages: [
        { name: '种子期', description: '种子发芽阶段', color: '#4CAF50', duration: '25-35天' },
        { name: '生长期', description: '茎叶快速生长', color: '#8BC34A', duration: '30-40天' },
        { name: '成熟期', description: '成熟收获阶段', color: '#FFC107', duration: '60-70天' }
      ]
    },
    {
      id: 3,
      name: '小麦',
      stages: [
        { name: '种子期', description: '种子发芽阶段', color: '#4CAF50', duration: '7-10天' },
        { name: '生长期', description: '茎叶快速生长', color: '#8BC34A', duration: '30-40天' },
        { name: '成熟期', description: '成熟收获阶段', color: '#FFC107', duration: '50-60天' }
      ]
    },
    {
      id: 4,
      name: '玉米',
      stages: [
        { name: '种子期', description: '种子发芽阶段', color: '#4CAF50', duration: '5-10天' },
        { name: '生长期', description: '茎叶快速生长', color: '#8BC34A', duration: '45-60天' },
        { name: '成熟期', description: '成熟收获阶段', color: '#FFC107', duration: '70-90天' }
      ]
    },
    {
      id: 5,
      name: '土豆',
      stages: [
        { name: '种子期', description: '种子发芽阶段', color: '#4CAF50', duration: '10-14天' },
        { name: '生长期', description: '茎叶快速生长', color: '#8BC34A', duration: '60-90天' },
        { name: '成熟期', description: '成熟收获阶段', color: '#FFC107', duration: '90-120天' }
      ]
    },
    {
      id: 6,
      name: '黄瓜',
      stages: [
        { name: '种子期', description: '种子发芽阶段', color: '#4CAF50', duration: '3-7天' },
        { name: '生长期', description: '茎叶快速生长', color: '#8BC34A', duration: '25-35天' },
        { name: '成熟期', description: '成熟收获阶段', color: '#FFC107', duration: '40-50天' }
      ]
    },
    {
      id: 7,
      name: '草莓',
      stages: [
        { name: '种子期', description: '种子发芽阶段', color: '#4CAF50', duration: '7-14天' },
        { name: '生长期', description: '茎叶快速生长', color: '#8BC34A', duration: '30-45天' },
        { name: '成熟期', description: '成熟收获阶段', color: '#FFC107', duration: '45-60天' }
      ]
    },
    {
      id: 8,
      name: '胡萝卜',
      stages: [
        { name: '种子期', description: '种子发芽阶段', color: '#4CAF50', duration: '10-14天' },
        { name: '生长期', description: '茎叶快速生长', color: '#8BC34A', duration: '60-70天' },
        { name: '成熟期', description: '成熟收获阶段', color: '#FFC107', duration: '70-90天' }
      ]
    },
    {
      id: 9,
      name: '茄子',
      stages: [
        { name: '种子期', description: '种子发芽阶段', color: '#4CAF50', duration: '7-10天' },
        { name: '生长期', description: '茎叶快速生长', color: '#8BC34A', duration: '50-60天' },
        { name: '成熟期', description: '成熟收获阶段', color: '#FFC107', duration: '60-80天' }
      ]
    },
    {
      id: 10,
      name: '辣椒',
      stages: [
        { name: '种子期', description: '种子发芽阶段', color: '#4CAF50', duration: '7-14天' },
        { name: '生长期', description: '茎叶快速生长', color: '#8BC34A', duration: '60-90天' },
        { name: '成熟期', description: '成熟收获阶段', color: '#FFC107', duration: '90-120天' }
      ]
    },
    {
      id: 11,
      name: '西瓜',
      stages: [
        { name: '种子期', description: '种子发芽阶段', color: '#4CAF50', duration: '5-10天' },
        { name: '生长期', description: '茎叶快速生长', color: '#8BC34A', duration: '30-45天' },
        { name: '成熟期', description: '成熟收获阶段', color: '#FFC107', duration: '60-80天' }
      ]
    },
    {
      id: 12,
      name: '南瓜',
      stages: [
        { name: '种子期', description: '种子发芽阶段', color: '#4CAF50', duration: '7-14天' },
        { name: '生长期', description: '茎叶快速生长', color: '#8BC34A', duration: '50-70天' },
        { name: '成熟期', description: '成熟收获阶段', color: '#FFC107', duration: '80-100天' }
      ]
    }
  ]);
  const [selectedPlant, setSelectedPlant] = useState<Plant | null>(null);
  const [currentStage, setCurrentStage] = useState(0);

  useEffect(() => {
    if (plants.length > 0) {
      setSelectedPlant(plants[0]);
    }
  }, [plants]);

  return (
    <div className="plant-encyclopedia">
      <h1>农作物生长图鉴</h1>
      
      <div className="plant-container">
        <div className="plant-list">
          {plants.map(plant => (
            <div 
              key={plant.id} 
              className={`plant-item ${selectedPlant?.id === plant.id ? 'active' : ''}`}
              onClick={() => setSelectedPlant(plant)}
            >
              {plant.name}
            </div>
          ))}
        </div>

        {selectedPlant && (
          <div className="plant-details">
            <div className="plant-gif-view">
              <img 
                src={`/plants/${selectedPlant.name.toLowerCase()}_stage${currentStage}.png`} 
                alt={`${selectedPlant.name} ${selectedPlant.stages[currentStage].name}`}
                // 注意：GIF图片应放置在public/plants目录下
                // 命名格式为：'作物名_stage序号.gif'（例如：番茄_stage0.gif）
              />
              <div className="stage-name">
                {selectedPlant.stages[currentStage].name}
              </div>
            </div>

            <div className="plant-stages">
              <h2>{selectedPlant.name}</h2>
              <div className="stage-buttons">
                {selectedPlant.stages.map((stage, index) => (
                  <button 
                    key={index}
                    className={`stage-btn ${currentStage === index ? 'active' : ''}`}
                    style={{ backgroundColor: stage.color }}
                    onClick={() => setCurrentStage(index)}
                  >
                    {stage.name}
                  </button>
                ))}
              </div>
              
              <div className="stage-info">
                <h3>{selectedPlant.stages[currentStage].name}</h3>
                <p>{selectedPlant.stages[currentStage].description}</p>
                <p>持续时间: {selectedPlant.stages[currentStage].duration}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PlantEncyclopedia;
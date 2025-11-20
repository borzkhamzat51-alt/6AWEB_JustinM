import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-data-binding-demo',
  standalone: true,
  imports: [FormsModule, CommonModule], 
  templateUrl: './data-binding-demo.html',
  styleUrls: ['./data-binding-demo.css']
})
export class DataBindingDemo {
  
  title = "Dragon Ball Z Universe";
  description = "Welcome to the world of Z-Fighters and Super Saiyans!";


  characterImage = 'assets/goku.png';
  width = 200;
  height = 200;
  altText = 'Goku Ultra Instinct';


  textColor = '#FF6B00'; 
  borderColor = '#00AAFF'; 

  isSuperSaiyan = true;
  isPoweringUp = false;

  characterName = 'Goku';

  powerLevel: number = 9000;
  maxPowerLevel = 1000000;

  increasePower() {
    if (this.powerLevel < this.maxPowerLevel) {
      this.powerLevel = Math.min(this.powerLevel * 1.5, this.maxPowerLevel);
      this.isPoweringUp = true;
      setTimeout(() => this.isPoweringUp = false, 500);
    }
  }

  decreasePower() {
    this.powerLevel = Math.max(this.powerLevel * 0.7, 1);
  }

  transform() {
    this.isSuperSaiyan = !this.isSuperSaiyan;
    this.powerLevel = this.isSuperSaiyan ? 
      this.powerLevel * 50 : 
      this.powerLevel / 50;
  }

  getPowerLevelColor(): string {
    if (this.powerLevel > 500000) return '#FF0000'; // Red for ultra instinct
    if (this.powerLevel > 100000) return '#FFD700'; // Gold for super saiyan
    if (this.powerLevel > 10000) return '#00FF00'; // Green for high power
    return '#FFFFFF'; // White for normal
  }
}
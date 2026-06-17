import { Component, OnInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-prize-page',
  standalone: true,
  templateUrl: './prize-page.html',
  styleUrls: ['./prize-page.css']
})
export class PrizePage implements OnInit, OnDestroy {

  colors = ['black', 'blue', 'green'];
  colorIndex = 0;
  headingColor = this.colors[this.colorIndex];

  images = [
    'https://picsum.photos/id/1015/600/300',
    'https://picsum.photos/id/1016/600/300',
    'https://picsum.photos/id/1018/600/300',
    'https://picsum.photos/id/1020/600/300',
    'https://picsum.photos/id/1024/600/300'
  ];

  currentIndex = 0;
  name = '';

  private intervalId: any; // stores the timer

  // Runs when component loads
  ngOnInit() {
    this.startAutoSlide();
  }

  // Runs when component is destroyed (important cleanup)
  ngOnDestroy() {
    clearInterval(this.intervalId);
  }

  // Change heading color in loop
  changeColor() {
    this.colorIndex = (this.colorIndex + 1) % this.colors.length;
    this.headingColor = this.colors[this.colorIndex];
  }

  // Manual next image (optional)
  nextImage() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

  // Auto slide every 2 seconds
  startAutoSlide() {
    this.intervalId = setInterval(() => {
      this.currentIndex = (this.currentIndex + 1) % this.images.length;
    }, 2000);
  }

  submit() {
    if (this.name.trim()) {
      alert(`🎉 ${this.name}, you won a prize!`);
    } else {
      alert('Please enter your name');
    }
  }
}
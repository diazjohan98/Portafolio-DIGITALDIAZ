import { Component, OnInit, ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-loading',
  templateUrl: './loading.html',
  styleUrls: ['./loading.css']
})
export class Loading implements OnInit {

  displayedText = '';
  private fullText = 'Estamos construyendo algo increíble 🚀';
  private index = 0;

  private typingSpeed = 150;
  private deletingSpeed = 20;
  private pauseTime = 3000; 

  private isDeleting = false;

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.startEffect();
  }

  startEffect() {
    setInterval(() => {

      if (!this.isDeleting && this.index < this.fullText.length) {
        this.displayedText += this.fullText[this.index];
        this.index++;
        this.cdr.detectChanges();
        return;
      }

      if (!this.isDeleting && this.index === this.fullText.length) {
        this.isDeleting = true;

        setTimeout(() => {
          this.index = this.fullText.length - 1;
        }, this.pauseTime);

        return;
      }

      if (this.isDeleting && this.index >= 0) {
        this.displayedText = this.displayedText.slice(0, -1);
        this.index--;
        this.cdr.detectChanges();

        if (this.index < 0) {
          this.isDeleting = false;
          this.index = 0;
        }
      }

    }, this.isDeleting ? this.deletingSpeed : this.typingSpeed);
  }
}
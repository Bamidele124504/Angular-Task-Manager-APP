import { Directive, ElementRef, Input, OnInit } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  standalone: true
})
export class Highlight implements OnInit {

  @Input() appHighlight: string = '';

  constructor(private element: ElementRef) {}

  ngOnInit() {

    console.log('Priority received:', this.appHighlight);

    if (this.appHighlight === 'high') {

      this.element.nativeElement.style.borderLeft = '6px solid #ff9800';


    }

  }

}

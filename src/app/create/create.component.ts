import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { ProductService } from '../product.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-create',
  standalone: true,
  imports: [FormsModule,CommonModule,RouterModule],
  templateUrl: './create.component.html',
  styleUrls: ['./create.component.css']
})
export class CreateComponent {
  title = '';
  imageurl = '';
  likes = 0;

  constructor(private productService: ProductService, private router: Router) {}

  addProduct() {
    const newProduct = {
      id: Date.now(), // unique id
      title: this.title,
      imageurl: this.imageurl || 'assets/default.jpg',
      likes: this.likes
    };

    this.productService.addProduct(newProduct);
    this.router.navigate(['/lists']); // go back to list
  }

  availableImages = [
  '/assets/images/lotus.jpg',
  '/assets/images/rose.jpg',
  '/assets/images/jasmine.jpg',
  '/assets/images/tulip.jpg',
  '/assets/images/lily.jpg',
  '/assets/images/marigold.jpg'
];

selectImage(img: string) {
  this.imageurl = img;
}

goBack() {
  this.router.navigate(['/lists']);
}


}

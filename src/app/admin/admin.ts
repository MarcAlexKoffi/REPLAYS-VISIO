import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule], // CommonModule for ngClass, etc.
  templateUrl: './admin.html',
  styleUrl: './admin.scss',
})
export class Admin {
    openAccordions: Set<number> = new Set([2]); // Default open UE 2

    toggleAccordion(id: number) {
        if (this.openAccordions.has(id)) {
            this.openAccordions.delete(id);
        } else {
            this.openAccordions.add(id);
        }
    }

    isOpen(id: number): boolean {
        return this.openAccordions.has(id);
    }
}


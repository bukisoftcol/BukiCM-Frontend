import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-expenses",
  templateUrl: "./expenses.component.html",
  styleUrls: ["./expenses.component.scss"],
})
export class ExpensesComponent implements OnInit {
  isVisibleRegisters: boolean = false;
  constructor() {}

  ngOnInit(): void {}

  visibleRegisters(): void { 
    this.isVisibleRegisters = !this.isVisibleRegisters;
  }
}

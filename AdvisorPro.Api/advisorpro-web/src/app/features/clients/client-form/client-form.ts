import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

//form
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ClientsService } from '../../../core/services/clients.service';
import { CreateClientDto, UpdateClientDto } from '../../../core/models/client.model';

//Angular Material
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';



@Component({
  selector: 'app-client-form',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './client-form.html',
  styleUrl: './client-form.scss',
})
export class ClientForm implements OnInit {
  form!: FormGroup;

  //edit
  isEditMode = false;
  clientId: string | null = null;

  loading = false;
  saving = false;
  error: string | null = null;

  riskLevel = ['Conservative', 'Balanced', 'Aggressive'];


  constructor(
    private clientsService: ClientsService,
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute
  ) { }


  ngOnInit(): void {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(200)]],
      email: ['', [Validators.required, Validators.maxLength(200), Validators.email]],
      phone: ['', [Validators.maxLength(50)]],
      riskLevel: ['Balanced', [Validators.required]],
      investmentPreferences: ['', [Validators.maxLength(1000)]]
    });

    //edit
    this.clientId = this.route.snapshot.paramMap.get('id');
    this.isEditMode = !!this.clientId;

    if (this.isEditMode && this.clientId) {
      this.loadClient(this.clientId);
    }
  }

  loadClient(clientId: string): void {
    this.loading = true;
    this.error = null;

    this.clientsService.getClientById(clientId).subscribe({
      next: (client) => {
        this.form.patchValue({
          name: client.name,
          email: client.email,
          phone: client.phone,
          riskLevel: client.riskLevel,
          investmentPreferences: client.investmentPreferences
        });

        this.loading = false;
      },
      error: (err) => {
        console.log(err);
        this.error = "Failed to load client";

        this.loading = false;
      }
    });
  }

  //edit & create
  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving = true;
    this.error = null;

    const formValue = this.form.value;

    //edit
    if (this.isEditMode && this.clientId) {
      const dto: UpdateClientDto = {
        name: formValue.name,
        email: formValue.email,
        phone: formValue.phone,
        riskLevel: formValue.riskLevel,
        investmentPreferences: formValue.investmentPreferences
      };

      this.clientsService.updateClient(this.clientId, dto).subscribe({
        next: () => {
          this.saving = false;

          this.router.navigate(['/clients']);
        },
        error: (err) => {
          console.log(err);
          this.error = "Failed to update client";

          this.saving = false;
        }
      });
    }
    //create
    else {

      const dto: CreateClientDto = {
        name: formValue.name,
        email: formValue.email,
        phone: formValue.phone,
        riskLevel: formValue.riskLevel,
        investmentPreferences: formValue.investmentPreferences
      };

      this.clientsService.createClient(dto).subscribe({
        next: () => {
          this.saving = false;

          this.router.navigate(['/clients']);
        },
        error: (err) => {
          console.log(err);
          this.error = "Failed to create client";

          this.saving = false;
        }
      });
    }
  }


  onCancel(): void {
    this.router.navigate(['/clients']);
  }
}

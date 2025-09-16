import { Component, DestroyRef, inject, OnInit } from "@angular/core";
import {
  Validators,
  FormGroup,
  FormControl,
  ReactiveFormsModule,
} from "@angular/forms";
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { ListErrorsComponent } from "../../shared/components/list-errors.component";
import { Errors } from "../models/errors.model";
import { UserService } from "./services/user.service";

interface AuthForm {
  email: FormControl<string>;
  password: FormControl<string>;
  username?: FormControl<string>;
}

@Component({
  selector: "app-auth-page",
  templateUrl: "./auth.component.html",
  imports: [RouterLink, ListErrorsComponent, ReactiveFormsModule],
})
export default class AuthComponent implements OnInit {
  authType = "";
  title = "";
  errors: Errors = { errors: {} };
  isSubmitting = false;
  authForm: FormGroup<AuthForm>;
  destroyRef = inject(DestroyRef);

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private userServie:UserService
  ) {
    this.authForm = new FormGroup<AuthForm>({
      email: new FormControl("", {
        validators: [Validators.required],
        nonNullable: true,
      }),
      password: new FormControl("", {
        validators: [Validators.required],
        nonNullable: true,
      }),
    });
  }

  ngOnInit(): void {
    this.authType = this.route.snapshot.url.at(-1)!.path;
    this.title = this.authType === "login" ? "Sign in" : "Sign up";
    if (this.authType === "register") {
      this.authForm.addControl(
        'username',
        new FormControl("", {
          validators: [Validators.required],
          nonNullable: true,
        }),
      );
    }
  }

  submitForm(): void {
    // login submit
    let userObj = {}
    if(this.authType == 'register'){
      userObj = {
      email:this.authForm.controls.email.value,
      password:this.authForm.controls.password.value,
      username:this.authForm.controls.username?.value,
    }
    this.userServie.create(userObj).subscribe(res=>{
      let result = res
      console.log(result,'666666666')
     if(result && result['data'] && result['data']['status'] == "Created Successfully"){
        this.router.navigateByUrl('/')
     }
    })
    }else{
      userObj = {
      email:this.authForm.controls.email.value,
      password:this.authForm.controls.password.value,
    }
    this.userServie.login(userObj).subscribe(res=>{
      let result = res
     if(result && result['data'] && result['data']['status'] == "Login Successfull"){
        this.router.navigateByUrl('/')
     }
    })
    }
    
  }
}

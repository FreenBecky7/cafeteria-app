import { Component, OnInit } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
})
export class RegisterPage implements OnInit {

  user = {
    name: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: ""
  }
  
  data:any=[]

  constructor(private http: HttpClient, private router: Router) { }

  ngOnInit() {
  }

  onSubmit(){
    this.user.confirmPassword = this.user.password
    this.http.post("http://localhost:3000/auth/register", this.user)
      .subscribe(data => {
        this.data = data;
        // console.log(this.data.password);
        console.log(this.data);
        
        this.router.navigate(['index']);
      })
  }

}

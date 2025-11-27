import { Injectable } from '@angular/core';
import { HttpClient, HttpEvent, HttpRequest } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DbserviceService {

  constructor(private http: HttpClient) { }

  Login(data: any) {
    return this.http.post("http://localhost:3000/Login", data).toPromise()

  }
  DistrictView() {
    return this.http.get("http://localhost:3000/DistrictView").toPromise()
  }

  LocationRegistration(data: any) {
    return this.http.post("http://localhost:3000/LocationRegistration", data).toPromise()
  }
  getLocation(data: any) {
    return this.http.post<any>("http://localhost:3000/getLocation", data).toPromise()
  }
  FlexMaterialRegistration(data: any) {
    return this.http.post("http://localhost:3000/FlexMaterialRegistration", data).toPromise()
  }
  FlexMaterialView() {
    return this.http.get("http://localhost:3000/FlexMaterialView").toPromise()
  }
  RegistrationFlexFrameOwner(data: any) {
    return this.http.post("http://localhost:3000/RegistrationFlexFrameOwner", data).toPromise()
  }
  getFlexFrameOwnerVerification() {
    return this.http.get("http://localhost:3000/getFlexFrameOwnerVerification").toPromise()
  }
  FlexFrameOwnerAccept(data: any) {
    return this.http.post("http://localhost:3000/FlexFrameOwnerAccept", data).toPromise()
  }

  FlexFrameOwnerReject(data: any) {
    return this.http.post("http://localhost:3000/FlexFrameOwnerReject", data).toPromise()
  }
  getFlexFrameVerificationByFFOID(data: any) {
    return this.http.post<any>("http://localhost:3000/getFlexFrameVerificationByFFOID", data).toPromise()
  }
  getFlexFrameVerification() {
    return this.http.get<any>("http://localhost:3000/getFlexFrameVerification").toPromise()
  }
  FlexFrameRegistration(data: any) {
    return this.http.post("http://localhost:3000/FlexFrameRegistration", data).toPromise()
  }
  RegistrationFlexShopOwner(data: any) {
    return this.http.post("http://localhost:3000/RegistrationFlexShopOwner", data).toPromise()
  }
  getFlexShopVerification() {
    return this.http.get<any>("http://localhost:3000/getFlexShopVerification").toPromise()
  }
  FlexShopAccept(data: any) {
    return this.http.post("http://localhost:3000/FlexShopAccept", data).toPromise()
  }
  FlexShopReject(data: any) {
    return this.http.post("http://localhost:3000/FlexShopReject", data).toPromise()
  }
  RegistrationCustomer(data: any) {
    return this.http.post("http://localhost:3000/RegistrationCustomer", data).toPromise()
  }
  getFlexShop() {
    return this.http.get<any>("http://localhost:3000/getFlexShop").toPromise()
  }
  getFlexFrame() {
    return this.http.get<any>("http://localhost:3000/getFlexFrame").toPromise()
  }
  getFlexFramebyDID(data: any) {
    return this.http.post("http://localhost:3000/getFlexFramebyDID", data).toPromise()
  }
  getFlexFramebyLID(data: any) {
    return this.http.post("http://localhost:3000/getFlexFramebyLID", data).toPromise()
  }
  getFlexShopbyDID(data: any) {
    return this.http.post("http://localhost:3000/getFlexShopbyDID", data).toPromise()
  }
  getFlexShopbyLID(data: any) {
    return this.http.post("http://localhost:3000/getFlexShopbyLID", data).toPromise()
  }
  getFlexFrameSingle(data: any) {
    return this.http.post("http://localhost:3000/getFlexFrameSingle", data).toPromise()
  }
  getFlexShopSingle(data: any) {
    return this.http.post("http://localhost:3000/getFlexShopSingle", data).toPromise()
  }
  FrameBooking(data: any) {
    return this.http.post("http://localhost:3000/FrameBooking", data).toPromise()
  }
  FlexShopMaking(data: any) {
    return this.http.post("http://localhost:3000/FlexShopMaking", data).toPromise()
  }
  getFlexFrameRequest(data: any) {
    return this.http.post<any>("http://localhost:3000/getFlexFrameRequest", data).toPromise()
  }
  getFlexFrameAssessment(data: any) {
    return this.http.post<any>("http://localhost:3000/getFlexFrameAssessment", data).toPromise()
  }
  BookingAccept(data: any) {
    return this.http.post("http://localhost:3000/BookingAccept", data).toPromise()
  }

  BookingReject(data: any) {
    return this.http.post("http://localhost:3000/BookingReject", data).toPromise()
  }
  getFlexMakingRequest(data: any) {
    return this.http.post<any>("http://localhost:3000/getFlexMakingRequest", data).toPromise()
  }
  getFrameRentPerMonth(data: any) {
    return this.http.post<any>("http://localhost:3000/getFrameRentPerMonth", data).toPromise()
  }
  MakingAccept(data: any) {
    return this.http.post("http://localhost:3000/MakingAccept", data).toPromise()
  }
  MakingReject(data: any) {
    return this.http.post("http://localhost:3000/MakingReject", data).toPromise()
  }
  getFrameRequestsCust(data: any) {
    return this.http.post("http://localhost:3000/getFrameRequestsCust", data).toPromise()
  }
  getShopRequestsCust(data: any) {
    return this.http.post("http://localhost:3000/getShopRequestsCust", data).toPromise()
  }
  getFramePay(data: any) {
    return this.http.post("http://localhost:3000/getFramePay", data).toPromise()
  }
  getShopPay(data: any) {
    return this.http.post("http://localhost:3000/getShopPay", data).toPromise()
  }
  FramePayment(data: any) {
    return this.http.post("http://localhost:3000/FramePayment", data).toPromise()
  }
  ShopPayment(data: any) {
    return this.http.post("http://localhost:3000/ShopPayment", data).toPromise()
  }
  FlexMakingDeny(data: any) {
    return this.http.post("http://localhost:3000/FlexMakingDeny", data).toPromise()
  }
  getFramePaymentCust(data: any) {
    return this.http.post("http://localhost:3000/getFramePaymentCust", data).toPromise()
  }
  getShopPaymentCust(data: any) {
    return this.http.post("http://localhost:3000/getShopPaymentCust", data).toPromise()
  }
  getFlexFramePayment(data: any) {
    return this.http.post("http://localhost:3000/getFlexFramePayment", data).toPromise()
  }

  flexcountbasedoncurrentdate(){
    return this.http.get("http://localhost:3000/flexcountbasedoncurrentdate").toPromise()

  }

  frameownerreport(data:any){
    return this.http.post("http://localhost:3000/frameownerreport", data).toPromise()

  }
  FlexShopReport(data:any){
    return this.http.post("http://localhost:3000/FlexShopReport", data).toPromise()

  }
  FlexFrameOwnerReAdd(data:any){
    return this.http.post("http://localhost:3000/FlexFrameOwnerReAdd", data).toPromise()

  }
  getCustomer(data:any){
    return this.http.post("http://localhost:3000/getCustomer", data).toPromise()

  }
  






  upload(file: File): Observable<HttpEvent<any>> {
    const formData: FormData = new FormData();
    formData.append('file', file);
    const req = new HttpRequest('POST', `http://localhost:3000/upload`,
      formData, {
      reportProgress: true,
      responseType: 'json'
    });
    return this.http.request(req);
  }
}


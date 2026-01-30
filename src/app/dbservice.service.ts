import { Injectable } from '@angular/core';
import { HttpClient, HttpEvent, HttpRequest } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DbserviceService {
  private readonly BASE_URL='https://flexpoint-backend.onrender.com'
  // private readonly BASE_URL = 'http://localhost:3000';

  constructor(private http: HttpClient) { }

  Login(data: any) {
    return this.http.post(`${this.BASE_URL}/Login`, data).toPromise()

  }
  DistrictView() {
    return this.http.get(`${this.BASE_URL}/DistrictView`).toPromise()
  }

  LocationRegistration(data: any) {
    return this.http.post(`${this.BASE_URL}/LocationRegistration`, data).toPromise()
  }
  getLocation(data: any) {
    return this.http.post<any>(`${this.BASE_URL}/getLocation`, data).toPromise()
  }
  FlexMaterialRegistration(data: any) {
    return this.http.post(`${this.BASE_URL}/FlexMaterialRegistration`, data).toPromise()
  }
  FlexMaterialView() {
    return this.http.get(`${this.BASE_URL}/FlexMaterialView`).toPromise()
  }
  RegistrationFlexFrameOwner(data: any) {
    return this.http.post(`${this.BASE_URL}/RegistrationFlexFrameOwner`, data).toPromise()
  }
  getFlexFrameOwnerVerification() {
    return this.http.get(`${this.BASE_URL}/getFlexFrameOwnerVerification`).toPromise()
  }
  FlexFrameOwnerAccept(data: any) {
    return this.http.post(`${this.BASE_URL}/FlexFrameOwnerAccept`, data).toPromise()
  }

  FlexFrameOwnerReject(data: any) {
    return this.http.post(`${this.BASE_URL}/FlexFrameOwnerReject`, data).toPromise()
  }
  getFlexFrameVerificationByFFOID(data: any) {
    return this.http.post<any>(`${this.BASE_URL}/getFlexFrameVerificationByFFOID`, data).toPromise()
  }
  getFlexFrameVerification() {
    return this.http.get<any>(`${this.BASE_URL}/getFlexFrameVerification`).toPromise()
  }
  FlexFrameRegistration(data: any) {
    return this.http.post(`${this.BASE_URL}/FlexFrameRegistration`, data).toPromise()
  }
  RegistrationFlexShopOwner(data: any) {
    return this.http.post(`${this.BASE_URL}/RegistrationFlexShopOwner`, data).toPromise()
  }
  getFlexShopVerification() {
    return this.http.get<any>(`${this.BASE_URL}/getFlexShopVerification`).toPromise()
  }
  FlexShopAccept(data: any) {
    return this.http.post(`${this.BASE_URL}/FlexShopAccept`, data).toPromise()
  }
  FlexShopReject(data: any) {
    return this.http.post(`${this.BASE_URL}/FlexShopReject`, data).toPromise()
  }
  RegistrationCustomer(data: any) {
    return this.http.post(`${this.BASE_URL}/RegistrationCustomer`, data).toPromise()
  }
  getFlexShop() {
    return this.http.get<any>(`${this.BASE_URL}/getFlexShop`).toPromise()
  }
  getFlexFrame() {
    return this.http.get<any>(`${this.BASE_URL}/getFlexFrame`).toPromise()
  }
  getFlexFramebyDID(data: any) {
    return this.http.post(`${this.BASE_URL}/getFlexFramebyDID`, data).toPromise()
  }
  getFlexFramebyLID(data: any) {
    return this.http.post(`${this.BASE_URL}/getFlexFramebyLID`, data).toPromise()
  }
  getFlexShopbyDID(data: any) {
    return this.http.post(`${this.BASE_URL}/getFlexShopbyDID`, data).toPromise()
  }
  getFlexShopbyLID(data: any) {
    return this.http.post(`${this.BASE_URL}/getFlexShopbyLID`, data).toPromise()
  }
  getFlexFrameSingle(data: any) {
    return this.http.post(`${this.BASE_URL}/getFlexFrameSingle`, data).toPromise()
  }
  getFlexShopSingle(data: any) {
    return this.http.post(`${this.BASE_URL}/getFlexShopSingle`, data).toPromise()
  }
  FrameBooking(data: any) {
    return this.http.post(`${this.BASE_URL}/FrameBooking`, data).toPromise()
  }
  FlexShopMaking(data: any) {
    return this.http.post(`${this.BASE_URL}/FlexShopMaking`, data).toPromise()
  }
  getFlexFrameRequest(data: any) {
    return this.http.post<any>(`${this.BASE_URL}/getFlexFrameRequest`, data).toPromise()
  }
  getFlexFrameAssessment(data: any) {
    return this.http.post<any>(`${this.BASE_URL}/getFlexFrameAssessment`, data).toPromise()
  }
  BookingAccept(data: any) {
    return this.http.post(`${this.BASE_URL}/BookingAccept`, data).toPromise()
  }

  BookingReject(data: any) {
    return this.http.post(`${this.BASE_URL}/BookingReject`, data).toPromise()
  }
  getFlexMakingRequest(data: any) {
    return this.http.post<any>(`${this.BASE_URL}/getFlexMakingRequest`, data).toPromise()
  }
  getFrameRentPerMonth(data: any) {
    return this.http.post<any>(`${this.BASE_URL}/getFrameRentPerMonth`, data).toPromise()
  }
  MakingAccept(data: any) {
    return this.http.post(`${this.BASE_URL}/MakingAccept`, data).toPromise()
  }
  MakingReject(data: any) {
    return this.http.post(`${this.BASE_URL}/MakingReject`, data).toPromise()
  }
  getFrameRequestsCust(data: any) {
    return this.http.post(`${this.BASE_URL}/getFrameRequestsCust`, data).toPromise()
  }
  getShopRequestsCust(data: any) {
    return this.http.post(`${this.BASE_URL}/getShopRequestsCust`, data).toPromise()
  }
  getFramePay(data: any) {
    return this.http.post(`${this.BASE_URL}/getFramePay`, data).toPromise()
  }
  getShopPay(data: any) {
    return this.http.post(`${this.BASE_URL}/getShopPay`, data).toPromise()
  }
  FramePayment(data: any) {
    return this.http.post(`${this.BASE_URL}/FramePayment`, data).toPromise()
  }
  ShopPayment(data: any) {
    return this.http.post(`${this.BASE_URL}/ShopPayment`, data).toPromise()
  }
  FlexMakingDeny(data: any) {
    return this.http.post(`${this.BASE_URL}/FlexMakingDeny`, data).toPromise()
  }
  getFramePaymentCust(data: any) {
    return this.http.post(`${this.BASE_URL}/getFramePaymentCust`, data).toPromise()
  }
  getShopPaymentCust(data: any) {
    return this.http.post(`${this.BASE_URL}/getShopPaymentCust`, data).toPromise()
  }
  getFlexFramePayment(data: any) {
    return this.http.post(`${this.BASE_URL}/getFlexFramePayment`, data).toPromise()
  }

  flexcountbasedoncurrentdate(){
    return this.http.get(`${this.BASE_URL}/flexcountbasedoncurrentdate`).toPromise()

  }

  frameownerreport(data:any){
    return this.http.post(`${this.BASE_URL}/frameownerreport`, data).toPromise()

  }
  FlexShopReport(data:any){
    return this.http.post(`${this.BASE_URL}/FlexShopReport`, data).toPromise()

  }
  FlexFrameOwnerReAdd(data:any){
    return this.http.post(`${this.BASE_URL}/FlexFrameOwnerReAdd`, data).toPromise()

  }
  getCustomer(data:any){
    return this.http.post(`${this.BASE_URL}/getCustomer`, data).toPromise()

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


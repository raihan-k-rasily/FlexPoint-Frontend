import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AdminMasterComponent } from './Admin/admin-master/admin-master.component';
import { AdminHomeComponent } from './Admin/admin-home/admin-home.component';
import { GuestMasterComponent } from './Guest/guest-master/guest-master.component';
import { GuestHomeComponent } from './Guest/guest-home/guest-home.component';
import { LoginComponent } from './Guest/login/login.component';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { LocationViewComponent } from './Admin/location-view/location-view.component';
import { LocationRegistrationComponent } from './Admin/location-registration/location-registration.component';
import { FlexMaterialRegistrationComponent } from './Admin/flex-material-registration/flex-material-registration.component';
import { FlexMaterialViewComponent } from './Admin/flex-material-view/flex-material-view.component';
import { RegistrationFlexFrameOwnerComponent } from './Guest/registration-flex-frame-owner/registration-flex-frame-owner.component';
import { FlexFrameOwnerVerificationComponent } from './Admin/flex-frame-owner-verification/flex-frame-owner-verification.component';
import { FlexFrameVerificationComponent } from './Admin/flex-frame-verification/flex-frame-verification.component';
import { FlexFrameOwnerMasterComponent } from './FlexFrameOwner/flex-frame-owner-master/flex-frame-owner-master.component';
import { FlexFrameOwnerHomeComponent } from './FlexFrameOwner/flex-frame-owner-home/flex-frame-owner-home.component';
import { FlexFrameRegistrationComponent } from './FlexFrameOwner/flex-frame-registration/flex-frame-registration.component';
import { FlexFrameViewComponent } from './FlexFrameOwner/flex-frame-view/flex-frame-view.component';
import { RegistrationFlexShopOWnerComponent } from './Guest/registration-flex-shop-owner/registration-flex-shop-owner.component';
import { FlexShopMasterComponent } from './FlexShop/flex-shop-master/flex-shop-master.component';
import { FlexShopHomeComponent } from './FlexShop/flex-shop-home/flex-shop-home.component';
import { CustomerMasterComponent } from './Customer/customer-master/customer-master.component';
import { CustomerHomeComponent } from './Customer/customer-home/customer-home.component';
import { FlexShopVerificationComponent } from './Admin/flex-shop-verification/flex-shop-verification.component';
import { RegistrationCustomerComponent } from './Guest/registration-customer/registration-customer.component';
import { FrameListingComponent } from './Customer/frame-listing/frame-listing.component';
import { ShopListingComponent } from './Customer/shop-listing/shop-listing.component';
import { FrameSingleComponent } from './Customer/frame-single/frame-single.component';
import { ShopSingleComponent } from './Customer/shop-single/shop-single.component';
import { FrameBookingComponent } from './Customer/frame-booking/frame-booking.component';
import { ShopBookingComponent } from './Customer/shop-booking/shop-booking.component';
import { FlexFrameRequestComponent } from './FlexFrameOwner/flex-frame-request/flex-frame-request.component';
import { FlexFrameAssessmentComponent } from './FlexFrameOwner/flex-frame-assessment/flex-frame-assessment.component';
import { FlexMakingRequestComponent } from './FlexShop/flex-making-request/flex-making-request.component';
import { FlexMakingAcceptComponent } from './FlexShop/flex-making-accept/flex-making-accept.component';
import { FrameRequestViewComponent } from './Customer/frame-request-view/frame-request-view.component';
import { ShopRequestViewComponent } from './Customer/shop-request-view/shop-request-view.component';
import { FramePaymentComponent } from './Customer/frame-payment/frame-payment.component';
import { ShopPaymentComponent } from './Customer/shop-payment/shop-payment.component';
import { FramepaymentviewComponent } from './Customer/framepaymentview/framepaymentview.component';
import { ShoppaymentviewComponent } from './Customer/shoppaymentview/shoppaymentview.component';
import { FlexFramePaymentComponent } from './FlexFrameOwner/flex-frame-payment/flex-frame-payment.component';
import { PiereportComponent } from './Admin/piereport/piereport.component';
import { DatewisebookingComponent } from './Admin/datewisebooking/datewisebooking.component';
import { ReportFrameDateWiseComponent } from './FlexFrameOwner/report-frame-date-wise/report-frame-date-wise.component';
import { ReportFlexDateWiseComponent } from './FlexShop/report-flex-date-wise/report-flex-date-wise.component';
import { CustomerProfileComponent } from './Customer/customer-profile/customer-profile.component';

@NgModule({
  declarations: [
    AppComponent,
    AdminMasterComponent,
    AdminHomeComponent,
    GuestMasterComponent,
    GuestHomeComponent,
    LoginComponent,
    LocationViewComponent,
    LocationRegistrationComponent,
    FlexMaterialRegistrationComponent,
    FlexMaterialViewComponent,
    RegistrationFlexFrameOwnerComponent,
    FlexFrameOwnerVerificationComponent,
    FlexFrameVerificationComponent,
    FlexFrameOwnerMasterComponent,
    FlexFrameOwnerHomeComponent,
    FlexFrameRegistrationComponent,
    FlexFrameViewComponent,
    RegistrationFlexShopOWnerComponent,
    FlexShopMasterComponent,
    FlexShopHomeComponent,
    CustomerMasterComponent,
    CustomerHomeComponent,
    FlexShopVerificationComponent,
    RegistrationCustomerComponent,
    FrameListingComponent,
    ShopListingComponent,
    FrameSingleComponent,
    ShopSingleComponent,
    FrameBookingComponent,
    ShopBookingComponent,
    FlexFrameRequestComponent,
    FlexFrameAssessmentComponent,
    FlexMakingRequestComponent,
    FlexMakingAcceptComponent,
    FrameRequestViewComponent,
    ShopRequestViewComponent,
    FramePaymentComponent,
    ShopPaymentComponent,
    FramepaymentviewComponent,
    ShoppaymentviewComponent,
    FlexFramePaymentComponent,
    PiereportComponent,
    DatewisebookingComponent,
    ReportFrameDateWiseComponent,
    ReportFlexDateWiseComponent,
    CustomerProfileComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }

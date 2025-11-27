import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminHomeComponent } from './Admin/admin-home/admin-home.component';
import { AdminMasterComponent } from './Admin/admin-master/admin-master.component';
import { GuestMasterComponent } from './Guest/guest-master/guest-master.component';
import { GuestHomeComponent } from './Guest/guest-home/guest-home.component';
import { LoginComponent } from './Guest/login/login.component';
import { LocationRegistrationComponent } from './Admin/location-registration/location-registration.component';
import { LocationViewComponent } from './Admin/location-view/location-view.component';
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
import { ReportFlexDateWiseComponent } from './FlexShop/report-flex-date-wise/report-flex-date-wise.component';
import { ReportFrameDateWiseComponent } from './FlexFrameOwner/report-frame-date-wise/report-frame-date-wise.component';
import { CustomerProfileComponent } from './Customer/customer-profile/customer-profile.component';

const routes: Routes = [
  {path:'adminmaster',component:AdminMasterComponent,
    children:[
      {path:'adminhome',component:AdminHomeComponent},
      {path:'locationregisration',component:LocationRegistrationComponent},
      {path:'locationview',component:LocationViewComponent},
      {path:'flexmaterialregistration',component:FlexMaterialRegistrationComponent},
      {path:'flexmaterialview',component:FlexMaterialViewComponent},
      {path:'flexframeownerverification',component:FlexFrameOwnerVerificationComponent},
      {path:'flexframeverification/:id',component:FlexFrameVerificationComponent},
      {path:'flexshopverification',component:FlexShopVerificationComponent},
      {path:'piereport',component:PiereportComponent},
      {path:'datewise',component:DatewisebookingComponent}
    ]
  },
  {path:'flexframeownermaster',component:FlexFrameOwnerMasterComponent,
    children:[
      {path:'flexframeownerhome',component:FlexFrameOwnerHomeComponent},
      {path:'flexframeregistration',component:FlexFrameRegistrationComponent},
      {path:'flexframeview',component:FlexFrameViewComponent},
      {path:'flexframerequest',component:FlexFrameRequestComponent},
      {path:'flexframeassessment/:id',component:FlexFrameAssessmentComponent},
      {path:'flexframepayment',component:FlexFramePaymentComponent},
      {path:'reportframedatewise',component:ReportFrameDateWiseComponent}
    ]
  },
  {path:'flexshopmaster',component:FlexShopMasterComponent,
    children:[
      {path:'flexshophome',component:FlexShopHomeComponent},
      {path:'flexmakingrequest',component:FlexMakingRequestComponent},
      {path:'flexmakingaccept/:id',component:FlexMakingAcceptComponent},
      {path:'reportflexdatewise',component:ReportFlexDateWiseComponent}
    ]
  },
  {path:'customermaster',component:CustomerMasterComponent,
    children:[
      {path:'customerhome',component:CustomerHomeComponent},
      {path:'framelisting',component:FrameListingComponent},
      {path:'shoplisting',component:ShopListingComponent},
      {path:'framesingle/:id',component:FrameSingleComponent},
      {path:'shopsingle/:id',component:ShopSingleComponent},
      {path:'framebooking/:id',component:FrameBookingComponent},
      {path:'shopbooking/:id',component:ShopBookingComponent},
      {path:'framerequestview',component:FrameRequestViewComponent},
      {path:'shoprequestview',component:ShopRequestViewComponent},
      {path:'framepayment/:id',component:FramePaymentComponent},
      {path:'shoppayment/:id',component:ShopPaymentComponent},
      {path:'framepaymentview',component:FramepaymentviewComponent},
      {path:'shoppaymentview',component:ShoppaymentviewComponent},
      {path:'customerprofile',component:CustomerProfileComponent}
    ]
  },
  {path:"",redirectTo:'guestmaster/guesthome',pathMatch:'full'},
  {path:'guestmaster',component:GuestMasterComponent,
    children:[
      {path:'guesthome',component:GuestHomeComponent},
      {path:'login',component:LoginComponent},
      {path:'registrationflexframeowner',component:RegistrationFlexFrameOwnerComponent},
      {path:'registrationflexshopowner',component:RegistrationFlexShopOWnerComponent},
      {path:'registrationcustomer',component:RegistrationCustomerComponent}
    ]
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }


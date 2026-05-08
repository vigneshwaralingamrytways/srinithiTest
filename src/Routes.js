import React from 'react';
import { Route } from 'react-router-dom';


const Modules = React.lazy(() => import('./pages/Modules/Modules'));
const Login = React.lazy(() => import('./pages/Login'));

// Masters
const OrderTransfer = React.lazy(() => import('./pages/Production/OrderTransfer/Dashboard'));
const StoreSearch = React.lazy(() => import('./pages/Master/Store/StoreSearch'));
const StockInward = React.lazy(() => import('./pages/StoresPages/StockInward/StockInwardSearch'));
const StockIssueSearch = React.lazy(() => import('./pages/StoresPages/MaterialIssueSearch/MaterialIssueSearch'));
const DispatchEntry = React.lazy(() => import('./pages/Production/DispathEntry/DispathEntry'));//New Added


// Application
const OrderSearch = React.lazy(() => import('./pages/Sales/NewOrder/OrderSearch'));
const UnProcessed = React.lazy(() => import('./pages/Sales/UnProcess/UnProcessed'));
const CoDetail = React.lazy(() => import('./pages/Sales/CoDetails/CoDetailSearch'));
const CoSearch = React.lazy(() => import('./pages/Sales/CoHdr/CoHdrSearch'));
const UomSearch = React.lazy(() => import('./pages/Master/UomMaster/UomMasterSearch'));
const ProductMaster = React.lazy(() => import('./pages/Master/Product/ProductMaster'));
const RegionMaster = React.lazy(() => import('./pages/Master/Region/RegionMaster'));
const MatCatMaster = React.lazy(() => import('./pages/Master/MatCategoryMaster/MatCatMaster'));
const SupplierSearch = React.lazy(() => import('./pages/Master/SuplierMaster/SupplierSearch'));
const CategoriesSearch = React.lazy(() => import('./pages/Master/Categories/CategoriesSearch'));



// Loan Handling
const DepMasterSearch = React.lazy(() => import('./pages/Master/DepartmentMaster/DepMasterSearch'));
const ApprovalSearch = React.lazy(() => import('./pages/Master/PriceApproval/ApprovalSearch'));
const RoleSearch = React.lazy(() => import('./pages/Master/RoleMaster/RoleSearch'));
const Materials = React.lazy(() => import('./pages/Master/MaterialMaster/MaterialMasterSearch'));
const ProductionEntrySearch = React.lazy(() => import('./pages/Production/ProductionEntrySeach/ProductionEntrySearch'));
const CustomerMaster = React.lazy(() => import('./pages/Master/Customer/CustomerMaster'));
const ProductionEntry = React.lazy(() => import('./pages/Production/ProductionEntry/ProductionEntry'));//new added




// Loan Reports & Analysis
const UnitMasterMenu = React.lazy(() => import('./pages/Master/UnitMaster/UnitMasterMenu'));

// Customer Handling
const DispatchSearch = React.lazy(() => import('./pages/Production/DispatchSearch/DispatchSearch'));
const MaSearch = React.lazy(() => import('./pages/Production/MaSearch/MaSearch'));


// IDL Handling
const PalletMaster = React.lazy(() => import('./pages/Master/PalletMaster/PalletMaster'));//new added

// Loan Receipts Handling
const LocationMaster = React.lazy(() => import('./pages/Master/LocationMaster/LocationMaster'));//new added
const ReckMaster = React.lazy(() => import('./pages/Master/ReckMaster/ReckMaster'));//new added
const CheckList = React.lazy(() => import('./pages/Master/CheckList/CheckListSearch'));//new added
const Purchasesearch = React.lazy(() => import('./pages/GateEntry/Purchaseinward/Purchasesearch'));


// Accounts Report & Analysis
const ApprovalProcess = React.lazy(() => import('./pages/Master/ApprovalProcess/ApprovalProcess'));

// Operation Masters
const UserMasterSearch = React.lazy(() => import('./pages/Master/UserMaster/UserMasterSearch'));





// Decision Tracker

const DecisionPage = React.lazy(() => import('./pages/Decision/DecisionPage/DecisionPage.js'));//new added










const CountrySearch = React.lazy(() => import('./pages/Master/CountryMaster/CountrySearch'));

// Production



const QualitySearch = React.lazy(() => import('./pages/Production/QualitySearch/QualitySearch'));

//const DispatchEntrySearch= React.lazy(() => import('./pages/Production/DispatchEntrySearch/DispatchEntrySearch'));
// const FgSearch= React.lazy(() => import('./pages/Production/FgSearch/FgSearch'));
// const DispatchEntry= React.lazy(() => import('./pages/Production/DispatchEntry/DispatchEntry'));
// const ProductionDashboard= React.lazy(() => import('./pages/Production/OrderTransfer/Dashboard'));
// const AdviceSearch= React.lazy(() => import('./pages/Production/ManufacturingAdvice/AdviceSearch'));
// const ProductionEntry= React.lazy(() => import('./pages/Production/ManufacturingAdvice/ProductionEntry'));
// const Dispathentrynew= React.lazy(() => import('./pages/Production/DispathEntryNew/Dispathentrynew'));
// const MAentry= React.lazy(() => import('./pages/Production/DispathEntryNew/Dispathentrynew'));


// Gate Entry

// const Salessearch= React.lazy(() => import('./pages/GateEntry/Sales/Salessearch'));
// const Scrapesearch= React.lazy(() => import('./pages/GateEntry/Scrape/Scrapesearch'));
const OfficeSearch = React.lazy(() => import('./pages/GateEntry/Officevehicle/OfficeSearch'));
const RGPSearch = React.lazy(() => import('./pages/GateEntry/RGP/RGPSearch'));
const WorkPermitSearch = React.lazy(() => import('./pages/GateEntry/WorkPermit/WorkPermitSearch'));
const CourierSearch = React.lazy(() => import('./pages/GateEntry/Courier/CourierSearch'));
const Fuelsearch = React.lazy(() => import('./pages/GateEntry/Fuel/Fuelsearch'));
const Dispatchsearch = React.lazy(() => import('./pages/GateEntry/Dispatch/DispatchSearch'));
const Scrapepass = React.lazy(() => import('./pages/GateEntry/Scrapepass/Scrapesearch'));
const Scrapesearch = React.lazy(() => import('./pages/GateEntry/Scrapepass/Scrapesearch'));//today new
const Personals = React.lazy(() => import('./pages/GateEntry/Personals/Personals'))//new Add
const WorkPermitEntrySearch = React.lazy(() => import('./pages/GateEntry/WorkPermitEntry/WorkPermitEntrySearch'))
const WorkPermitOutward = React.lazy(() => import('./pages/GateEntry/WorkPermitOutward/WorkPermitOutward'))

//Costing
const CostSheet = React.lazy(() => import('./pages/Costing/CostSheet/CostSheet'));//new
const DailyFG = React.lazy(() => import('./pages/Costing/DailyFG/DailyFG'));//new
const MaterialCost = React.lazy(() => import('./pages/Costing/MaterialCost/MaterialCost'));//new
const MaterialMaster = React.lazy(() => import('./pages/Costing/MaterialMaster/MaterialMaster'));//new
const MonthlyFG = React.lazy(() => import('./pages/Costing/MonthlyFG/MonthlyFG'));//new
const ProductionPlan = React.lazy(() => import('./pages/Costing/ProductionPlan/ProductionPlan'));//new



//Visitors
const AppointmentSearch = React.lazy(() => import('./pages/Visitors/Appointment/AppointmentSearch'))
const Foodsearch = React.lazy(() => import('./pages/Visitors/FoodSearch/Foodsearch'))
const VisitorMaster = React.lazy(() => import('./pages/Visitors/Masters/Masters'))

//Machine Maintenance
const Location = React.lazy(() => import('./pages/MachineMaintenance/LocationMaster/Location'))
const SubLocationSearch = React.lazy(() => import('./pages/MachineMaintenance/SubLocation/SubLocationSearch'))
const AssetCategory = React.lazy(() => import('./pages/MachineMaintenance/AssetCategory/AssetCategory'))
const AssetSubCatSearch = React.lazy(() => import('./pages/MachineMaintenance/AssetSubCat/AssetSubCatSearch'))
const AssetMasterSearch = React.lazy(() => import('./pages/MachineMaintenance/AssetMaster/AssetMasterSearch'))
const ComplaintSearch = React.lazy(() => import('./pages/MachineMaintenance/BrakDownAndcomplaints/Complaints/ComplaintSearch'))





//FGStockManagement
// const  ReelDashboard= React.lazy(() => import('./pages/FGStockManagement/ReelDashboard/ReelDashboard'));
// const  SheetDashboard= React.lazy(() => import('./pages/FGStockManagement/SheetDashboard/SheetDashboard'));
// const  AgingDashboard= React.lazy(() => import('./pages/FGStockManagement/AgingDashboard/AgingDashboard'));
// const  AgingreelDashboard= React.lazy(() => import('./pages/FGStockManagement/AgingreelDashboard/AgingreelDashboard'));//new added
// const  fgDashboard= React.lazy(() => import('./pages/FGStockManagement/Dashboard/MainClass'));

// const  FGStock= React.lazy(() => import('./pages/FGStockManagement/FGStock/FGStock'));
// const  LoadPallet= React.lazy(() => import('./pages/FGStockManagement/LoadPallet/LoadPallet'));
// const  SearchPallet= React.lazy(() => import('./pages/FGStockManagement/SearchPallet/SearchPallet'));
// const  ReckSearch= React.lazy(() => import('./pages/FGStockManagement/ReckSearch/ReckSearch'));
// const  LoadReel= React.lazy(() => import('./pages/FGStockManagement/LoadReel/LoadReel'));
// const  SearchReel= React.lazy(() => import('./pages/FGStockManagement/SearchReel/SearchReel'));

//FGStockManagement
const ReelDashboard = React.lazy(() => import('./pages/FGStockManagement/ReelDashboard/ReelDashboard'));
const SheetDashboard = React.lazy(() => import('./pages/FGStockManagement/SheetDashboard/SheetDashboard'));
const AgingDashboard = React.lazy(() => import('./pages/FGStockManagement/AgingDashboard/AgingDashboard'));
const AgingreelDashboard = React.lazy(() => import('./pages/FGStockManagement/AgingreelDashboard/AgingreelDashboard'));//new added
const fgDashboard = React.lazy(() => import('./pages/FGStockManagement/Dashboard/MainClass'));

const FGStock = React.lazy(() => import('./pages/FGStockManagement/FGStock/FGStock'));
const LoadPallet = React.lazy(() => import('./pages/FGStockManagement/LoadPallet/LoadPallet'));
const SearchPallet = React.lazy(() => import('./pages/FGStockManagement/SearchPallet/SearchPallet'));
const ReckSearch = React.lazy(() => import('./pages/FGStockManagement/ReckSearch/ReckSearch'));
const LoadReel = React.lazy(() => import('./pages/FGStockManagement/LoadReel/LoadReel'));
const SearchReel = React.lazy(() => import('./pages/FGStockManagement/SearchReel/SearchReel'));

// MR GRN Common Components
const MaterialRequest = React.lazy(() => import('./pages/ProductionPages/MaterialRequest/MaterialRequestSearch'));
const PrItemAmendSearch = React.lazy(() => import('./pages/PurchasePages/MaterialPR/PrItemAmendSearch'))
const PurchaseRequest = React.lazy(() => import('./pages/PurchasePages/MaterialPR/MaterialRequestSearch'));
const GrnApproval = React.lazy(() => import('./pages/ProductionPages/GRNApproval/GateEntrySearch'));


// Purchase Components
const PoEntry = React.lazy(() => import('./pages/PurchasePages/PoSearch/GeneratePo/PoEntry'));
const ServicePoEntry = React.lazy(() => import('./pages/PurchasePages/PoSearch/ServicePo/ServicePoEntry'));
const JoPo = React.lazy(() => import('./pages/PurchasePages/PoSearch/JobOrderPo/JoPoEntry'));
const POSearch = React.lazy(() => import('./pages/PurchasePages/PoSearch/POSearch'));
const PoItemsSearch = React.lazy(() => import('./pages/PurchasePages/PoItemsSearch/PoItemsSearch'));
const TallyDownloadExcel = React.lazy(() => import('./pages/PurchasePages/PoTallyExcel/POSearch'));
const CeoPoSearch = React.lazy(() => import('./pages/PurchasePages/PoSearch/CeoPoSearch'));

//
const PrView = React.lazy(() => import('./pages/PurchasePages/MaterialPR/MRview'));
const SrView = React.lazy(() => import('./pages/PurchasePages/ServicePr/SPRSearch'));
const PoView = React.lazy(() => import('./pages/PurchasePages/PoSearch/PoViewSearch'))

// Common Components
const PrSearch = React.lazy(() => import('./pages/PurchasePages/PurchaseRequest/PurchaseRequestSearch'));
const GrnEntrySearch = React.lazy(() => import('./pages/StoresPages/GrnEntriesSearch/GrnEntrySearch'));
const ServiceRequest = React.lazy(() => import('./pages/PurchasePages/ServicePr/ServiceRequestSearch'));
const JoPrSearch = React.lazy(() => import('./pages/PurchasePages/JobOrderPR/JoPRSearch'));
const CeoRequestSearch = React.lazy(() => import('./pages/PurchasePages/PurchaseRequest/CeoRequestSearch'));
// Accounts Components
const PurchaseSearch = React.lazy(() => import('./pages/Acounts/Invoice/PurchaseSearch'));
const AcoutsPurchase = React.lazy(() => import('./pages/Acounts/AccountsPurchase/PoSearch'))

// Store Component
const GrnEntry = React.lazy(() => import('./pages/StoresPages/GateEntryW/GateEntrySearch'));
const PoGateEntry = React.lazy(() => import('./pages/StoresPages/PoGateEntry/PoSearch'));
const GateSearch = React.lazy(() => import('./pages/StoresPages/GateEntry/GateEntrySearch'));

const StoresRequest = React.lazy(() => import('./pages/StoresPages/MaterialRequest/MaterialRequestSearch'));
const MaterialSearchStores = React.lazy(() => import('./pages/Master/MaterialMaster/MaterialMasterSearch'));
const DamagedGoods = React.lazy(() => import('./pages/StoresPages/DamagedGoods/DamagedGoodsSearch'));

const GrnSearch = React.lazy(() => import('./pages/PurchasePages/PoSearch/GrnSearch/GrnSearch'));
const StockTransferSearch = React.lazy(() => import('./pages/StoresPages/StockTransfer/StockTransferSearch'));
const PurchaseGrnEntrySearch = React.lazy(() => import('./pages/StoresPages/GrnEntriesSearch/PurchaseGrnEntrySearch'));


//Budget
const budgetMaster = React.lazy(() => import('./pages/Budget/BudgetMaster/BudgetMasterSearch'));
const budgetAmountMaster = React.lazy(() => import('./pages/Budget/BudgetAmountMaster/BudgetAmountSearch'));
const BudgetAmountView = React.lazy(() => import('./pages/Budget/BudgetAmountMaster/BudgetAmountView'));
const DashBoard = React.lazy(() => import('./pages/Budget/DashBoard/DashBoard'));
const DepHodDashboard = React.lazy(() => import('./pages/Budget/DashBoard/DepHodDashboard'));

const UnderMaintenance = React.lazy(() => import('./Components/UnderMaintenance'));

const QueryAndSolution = React.lazy(() => import('./pages/QueryAndSolution/QueryAndSolution'));
const ProcessQuery = React.lazy(() => import('./pages/QueryAndSolution/ProcessQuery'));
const ProcessMasterQuery = React.lazy(() => import('./pages/QueryAndSolution/ProcessMasterQuery'));
const ProcessMasterSearch = React.lazy(() => import('./pages/QueryAndSolution/ProcessMasterSearch'));
const MenuMasterSearch = React.lazy(() => import('./pages/QueryAndSolution/MenuMaster/MenuMasterSearch'));


const SlidingMenu = React.lazy(() => import('./Components/SlidingMenu/SlidingMenu'));
const SlidingMenu2 = React.lazy(() => import('./Components/NewHomePage/Contacts'));

const ReleaseInfo = React.lazy(() => import('./pages/Release/ReleaseInformation'));
const ManageActivity = React.lazy(() => import('./pages/Master/ManageActivity/ManageActivity'));
// didigital repo
const DocumentEntrySearch = React.lazy(() => import('./pages/DigitalRepo/Master/DocumentEntrySearch'));

const UserMasterSearchDigitalRepo = React.lazy(() => import('./pages/DigitalRepo/Master/UserMaster/UserMasterSearch'));


const SearchPage = React.lazy(() => import('./pages/SearchPage/SearchPage'));

const UploadForm = React.lazy(() => import('./pages/SearchPage/Popup/UploadForm'));
const DocumentDetailPage = React.lazy(() => import('./pages/SearchPage/Popup/DocumentDetailPage'));
// Decision Making

const DecisionMaking = React.lazy(() => import('./pages/Decision Portal/AppInner'));


export default [
    <Route path='/login' exact component={Login} />,
    <Route path='/modules' exact component={Modules} />,
    <Route path='/underMaintenance' exact component={UnderMaintenance} />,
    // <Route path='/processModule' exact component={SlidingMenu} /> ,
    <Route path='/processModule' exact component={SlidingMenu2} />,
    <Route path='/released' exact component={ReleaseInfo} />,

    <Route path="/master/manageActivity" exact component={ManageActivity} />,
    <Route path='/process/querySolutions' exact component={QueryAndSolution} />,
    // <Route path='/FunctionMaster' exact component={ProcessQuery}/>,
    <Route path='/ProcessMaster' exact component={ProcessMasterQuery} />,
    <Route path='/processSearch' exact component={ProcessMasterSearch} />,
    <Route path='/Activityearch' exact component={MenuMasterSearch} />,



    //digital repo

    <Route path='/entry/search' exact component={DocumentEntrySearch} />,
    <Route path='/user/search' exact component={UserMasterSearchDigitalRepo} />,

    <Route path='/search' exact component={SearchPage} />,
    <Route path="/documents" exact component={UploadForm} />,
    <Route path="/document-detail" exact component={DocumentDetailPage} />,

    // Decision Making
    <Route path="/decisionMaking" exact component={DecisionMaking} />,

    //Sales
    <Route path='/sales/unprocessed' exact component={UnProcessed} />,
    /*  <Route path='/sales' exact component={Dashboard}/>, */
    <Route path='/sales/order' exact component={OrderSearch} />,

    //  <Route path='/sales/orderItems' exact component={OrderItem} />,
    <Route path='/sales/customerOrder' exact component={CoSearch} />,
    <Route path='/sales/customerOrderItem' exact component={CoDetail} />,
    //  <Route path='/sales/reviewOrder' exact component={ReviewOrder} />,
    //  <Route path='/sales/orderApproval' exact component={ApproveOrder} />,
    //  <Route path='/sales/confirmOrder' exact component={ConfirmOrder} />,
    //  <Route path='/sales/sendToProduction' exact component={STPSearch} />,
    // Master
    <Route path='/master/customer' exact component={CustomerMaster} />,
    <Route path='/master/regon' exact component={RegionMaster} />,
    <Route path='/master/product' exact component={ProductMaster} />,
    // <Route path='/master/productprize' exact component={ProductPrizeList}/>,
    <Route path='/master/approval' exact component={ApprovalSearch} />,
    <Route path='/master/unitMaster' exact component={UnitMasterMenu} />,
    <Route path='/master/department' exact component={DepMasterSearch} />,
    <Route path='/master/role' exact component={RoleSearch} />,
    <Route path='/master/user' exact component={UserMasterSearch} />,
    <Route path='/master/palletMaster' exact component={PalletMaster} />,//new added
    <Route path='/master/reckMaster' exact component={ReckMaster} />,//new added
    <Route path='/master/locationMaster' exact component={LocationMaster} />,//new added
    <Route path='/master/checkList' exact component={CheckList} />,
    // <Route path='/master/checkListGroup' exact component={CheckListGroup}/>,
    <Route path='/masters/approvals' exact component={ApprovalProcess} />,
    <Route path='/masters/materials' exact component={Materials} />,
    <Route path='/masters/materialsCat' exact component={MatCatMaster} />,
    <Route path='/masters/supplierMaster' exact component={SupplierSearch} />,
    <Route path='/master/CatMaster' exact component={CategoriesSearch} />,
    <Route path='/master/store' exact component={StoreSearch} />,
    <Route path='/master/UOM' exact component={UomSearch} />,
    <Route path='/master/country' exact component={CountrySearch} />,


    // Production
    <Route path='/production/dispatchentry' exact component={DispatchEntry} />,//new added
    <Route path='/production/dispatchsearch' exact component={DispatchSearch} />,
    <Route path='/production/productionentrySearch' exact component={ProductionEntrySearch} />,
    <Route path='/production/maSearch' exact component={MaSearch} />,
    <Route path='/production/productionentry' exact component={ProductionEntry} />,//new added

    <Route path='/production/ordertransfer' exact component={OrderTransfer} />,
    <Route path='/production/qualitysearch' exact component={QualitySearch} />,
    <Route path='/production/storesRequest' exact component={MaterialRequest} />,

    // <Route path='/production/fgSearch' exact component={FgSearch}/>,
    // <Route path='/production/dispatchEntry' exact component={DispatchEntry}/>,
    // <Route path='/production/orderTransfer' exact component={ProductionDashboard}/>,
    // <Route path='/production/manufacturingAdvice' exact component={AdviceSearch}/>,
    // <Route path='/production/productionEntry' exact component={ProductionEntry}/>,
    // <Route path='/production/Dispathentrynew' exact component={Dispathentrynew}/>,
    //<Route path='/production/DispatchEntrySearch' exact component={DispatchEntrySearch}/>,
    //<Route path='/production/Dispathentrynewbb' exact component={MAentry}/>,


    // Gate Entry
    <Route path='/gateentry/Purchaseinward' exact component={Purchasesearch} />,
    // <Route path='/gateentry/Sales' exact component={Salessearch}/>,
    //<Route path='/gateentry/Scrape' exact component={Scrapesearch}/>,
    <Route path='/gateentry/Officevehicle' exact component={OfficeSearch} />,
    <Route path='/gateentry/RGP' exact component={RGPSearch} />,
    <Route path='/gateentry/workpermit' exact component={WorkPermitSearch} />,
    <Route path='/gateentry/courier' exact component={CourierSearch} />,
    <Route path='/gateentry/fuel' exact component={Fuelsearch} />,
    <Route path='/gateentry/dispatch' exact component={Dispatchsearch} />,
    <Route path='/gateentry/Scrapepass' exact component={Scrapesearch} />,
    <Route path='/gateentry/Personals' exact component={Personals} />,//new Add
    <Route path='/gateentry/workPermitEntry' exact component={WorkPermitEntrySearch} />,//new Add

    <Route path='/gateentry/workPermitOutward' exact component={WorkPermitOutward} />,//new Add

    //costing
    <Route path='/costing/costsheet' exact component={CostSheet} />,//new
    <Route path='/costing/dailyfg' exact component={DailyFG} />,//new
    <Route path='/costing/materialcost' exact component={MaterialCost} />,//new
    <Route path='/costing/materialmaster' exact component={MaterialMaster} />,//new
    <Route path='/costing/monthlyfg' exact component={MonthlyFG} />,//new
    <Route path='/costing/productionplan' exact component={ProductionPlan} />,//new




    // Visitors

    <Route path='/visitors/appointment' exact component={AppointmentSearch} />,
    <Route path='/visitors/foodsearch' exact component={Foodsearch} />,
    <Route path='/visitors/masters' exact component={VisitorMaster} />,



    // Machine Maintenance
    <Route path='/maintenance/location' exact component={Location} />,
    <Route path='/maintenance/subLocation' exact component={SubLocationSearch} />,
    <Route path='/maintenance/assetCategory' exact component={AssetCategory} />,
    <Route path='/maintenance/assetSubCategory' exact component={AssetSubCatSearch} />,
    <Route path='/maintenance/assetMaster' exact component={AssetMasterSearch} />,
    <Route path='/maintenance/Complaints' exact component={ComplaintSearch} />,


    //FG STock


    //  <Route path='/fgstock/reeldashboard' exact component={ReelDashboard}/>,
    // <Route path='/fgstock/sheetdashboard' exact component={SheetDashboard}/>,
    //  <Route path='/fgstock/agingdashboard' exact component={AgingDashboard}/>,
    //  <Route path='/fgstock/agingdreeldashboard' exact component={AgingreelDashboard}/>,
    // <Route path='/fgstock/dashboard' exact component={fgDashboard}/>,
    //  <Route path='/fgstock/FGStock' exact component={FGStock}/>,
    // <Route path='/fgstock/loadpallet' exact component={LoadPallet}/>,
    // <Route path='/fgstock/searchpallet' exact component={SearchPallet}/>,
    // <Route path='/fgstock/recksearch' exact component={ReckSearch}/>,

    // <Route path='/fgstock/loadreel' exact component={LoadReel}/>,
    // <Route path='/fgstock/Searchreel' exact component={SearchReel}/>, 



    <Route path='/fgstock/reeldashboard' exact component={ReelDashboard} />,
    <Route path='/fgstock/sheetdashboard' exact component={SheetDashboard} />,
    <Route path='/fgstock/agingdashboard' exact component={AgingDashboard} />,
    <Route path='/fgstock/agingdreeldashboard' exact component={AgingreelDashboard} />,//new added
    <Route path='/fgstock/dashboard' exact component={fgDashboard} />,
    <Route path='/fgstock/FGStock' exact component={FGStock} />,
    <Route path='/fgstock/loadpallet' exact component={LoadPallet} />,
    <Route path='/fgstock/searchpallet' exact component={SearchPallet} />,
    <Route path='/fgstock/recksearch' exact component={ReckSearch} />,

    <Route path='/fgstock/loadreel' exact component={LoadReel} />,
    <Route path='/fgstock/Searchreel' exact component={SearchReel} />,

    // MR GRN Common Components
    <Route path='/common/storesRequest' exact component={MaterialRequest} />,
    <Route path='/common/amendItems' exact component={PrItemAmendSearch} />,
    <Route path='/common/materialpr' exact component={PurchaseRequest} />,
    <Route path='/common/grnApproval' exact component={GrnApproval} />,

    // Purchase Components
    <Route path='/purchase/poentry' exact component={PoEntry} />,
    <Route path='/purchase/ServicePoEntry' exact component={ServicePoEntry} />,
    <Route path='/purchase/joPo' exact component={JoPo} />,
    <Route path='/purchase/posearch' exact component={POSearch} />,
    <Route path='/purchase/Ceoposearch' exact component={CeoPoSearch} />,
    <Route path='/purchase/poitemssearch' exact component={PoItemsSearch} />,
    <Route path='/purchase/poTallyDownload' exact component={TallyDownloadExcel} />,

    //  Common Components
    <Route path='/purchase/matprsearch' exact component={PrSearch} />,
    <Route path='/purchase/ceoMatprsearch' exact component={CeoRequestSearch} />,

    <Route path='/purchase/serviceprsearch' exact component={PrSearch} />,
    <Route path='/purchase/grnEntrySearch' exact component={GrnEntrySearch} />,


    // Accounts Components
    <Route path='/accounts/invoiceSearch' exact component={PurchaseSearch} />,
    <Route path='/accounts/accountPurchase' exact component={AcoutsPurchase} />,


    // Stores
    <Route path='/stores/grnentry' exact component={GrnEntry} />,
    <Route path='/stores/poGateEntry' exact component={PoGateEntry} />,
    <Route path='/stores/grnitems' exact component={GateSearch} />,
    <Route path='/stores/inward' exact component={StockInward} />,
    <Route path='/stores/materialreq1' exact component={StoresRequest} />,
    <Route path='/stores/materialsearch' exact component={MaterialSearchStores} />,
    <Route path='/stores/damagegoods' exact component={DamagedGoods} />,
    <Route path='/stores/materialIssueSearch' component={StockIssueSearch}></Route>,
    <Route path='/stores/GrnSearch' exact component={GrnSearch} />,
    <Route path='/stores/PurchaseGrnEntry' exact component={PurchaseGrnEntrySearch} />,

    //Store Common Components
    <Route path='/stores/grnEntrySearch' exact component={GrnEntrySearch} />,
    <Route path='/common/servicepr' exact component={ServiceRequest} />,
    <Route path='/common/joPr' exact component={JoPrSearch} />,


    <Route path='/view/matPr' exact component={PrView} />,
    <Route path='/view/servicepr' exact component={SrView} />,
    <Route path='/view/po' exact component={PoView} />,
    <Route path='/stores/stockTransfer' exact component={StockTransferSearch} />,

    //Budget
    <Route path='/budgetMaster' exact component={budgetMaster} />,
    <Route path='/budgetAmount' exact component={budgetAmountMaster} />,
    <Route path='/budgetAmountView' exact component={BudgetAmountView} />,
    <Route path='/budgetDashBoard' exact component={DashBoard} />,
    <Route path='/budgetDepDashBoard' exact component={DepHodDashboard} />,


    // Digital Repository

    // <Route path='/search' exact component={SearchPage} />,
    // <Route path="/documents" exact component={UploadForm} />,
    // <Route path="/document-detail" exact component={DocumentDetailPage} />,


    // Decision Tracker

    <Route path='/decision' exact component={DecisionPage} />

];       

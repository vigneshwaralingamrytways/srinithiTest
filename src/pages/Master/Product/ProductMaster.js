import { useState } from 'react';
import SimpleCard from '../../../UI/cards/SimpleCard';
import classes from '../Master.module.css';
import { NewTable } from '../../../Components/CommonImports/CommonImports';
import ProductTable from './Table/ProductTable';
import NewProduct from './NewProduct';
import NewRegionRate from './Popup/NewRegionRate';
import ViewFilePopup from "./Popup/ViewFilePopup";

function ProductMaster() {

  /* ---------------- SLIDER STATE ---------------- */
  const [showSlider, setShowSlider] = useState(false);
  const [activeAction, setActiveAction] = useState(null);
  const [selectedRow, setSelectedRow] = useState(null);

  /* ---------------- STATIC PRODUCT DATA ---------------- */
  const [originalProduct] = useState([
    {
      productCode: "APP-001",
      productGroup: { groupName: "Kavitha" },
      machineName: "Loan",
      quality: "PAN",
      gstPercentage: "12-09-2025",
      documents: []
    },
    {
      productCode: "APP-002",
      productGroup: { groupName: "Anand" },
      machineName: "OD",
      quality: "Aadhaar",
      gstPercentage: "11-09-2025",
      documents: []
    }
  ]);

  const [product, setProduct] = useState([...originalProduct]);
  const [filters, setFilters] = useState({});
  const [anchorEl, setAnchorEl] = useState(null);

  /* ---------------- SLIDER HANDLER ---------------- */
  const showFormHandler = (rowData, action) => () => {
    setSelectedRow(rowData);
    setActiveAction(action);
    setShowSlider(true);
  };

  const closeSlider = () => {
    setShowSlider(false);
    setSelectedRow(null);
    setActiveAction(null);
  };

  /* ---------------- FILTER TEMPLATE ---------------- */
  const template = {
    fields: [
      { title: "Loan No", type: "text", name: "loanno" },
      { title: "Customer Name", type: "text", name: "name" },
      {
        title: "Loan Type",
        type: "select",
        name: "type",
        options: [
          { value: "Home Loan", label: "Home Loan" },
          { value: "Personal Loan", label: "Personal Loan" },
          { value: "Car Loan", label: "Car Loan" }
        ]
      }
    ]
  };

  /* ---------------- FILTER HANDLERS ---------------- */
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleApplyFilter = () => {
    const filtered = originalProduct.filter(row => {
      return Object.entries(filters).every(([key, value]) => {
        if (!value) return true;
        if (key === "productGroup")
          return row.productGroup?.groupName
            ?.toLowerCase()
            .includes(value.toLowerCase());
        return row[key]?.toString().toLowerCase().includes(value.toLowerCase());
      });
    });
    setProduct(filtered);
  };

  const handleResetFilters = () => {
    setFilters({});
    setProduct([...originalProduct]);
  };

  return (
    <div className={classes.container}>
      <SimpleCard md={12} className={classes.sliderWrapper}>

        <div
          className={`${classes.sliderTrack} ${
            showSlider ? classes.slideLeft : ""
          }`}
        >

          {/* ================= TABLE PANEL ================= */}
          <div className={classes.sliderPanel}>
            <NewTable
              title="Generate Internal Doc"
              cols={ProductTable(showFormHandler)}
              data={product}
              rows={10}
              template={template}
              filters={filters}
              setFilters={setFilters}
              handleFilterChange={handleFilterChange}
              handleApplyFilter={handleApplyFilter}
              handleResetFilters={handleResetFilters}
              anchorEl={anchorEl}
              filterColor={Object.values(filters).some(f => f) ? "red" : "green"}
            />
          </div>

          {/* ================= SLIDER CONTENT PANEL ================= */}
          <div className={classes.sliderPanel}>

            {/* {activeAction === "View" && selectedRow && (
              <ViewFilePopup
                productId={selectedRow.productCode}
                existingDocs={selectedRow.documents}
                onCancel={closeSlider}
              />
            )} */}

            {activeAction === "Upload" && selectedRow && (
              <NewRegionRate
                productId={selectedRow.productCode}
                mode="UPLOAD"
                existingDocs={selectedRow.documents}
                onCancel={closeSlider}
              />
            )}

            {(activeAction === "Add" || activeAction === "Edit") && (
              <NewProduct
                selectedItem={selectedRow}
                onCancel={closeSlider}
              />
            )}

          </div>

        </div>
      </SimpleCard>
    </div>
  );
}

export default ProductMaster;

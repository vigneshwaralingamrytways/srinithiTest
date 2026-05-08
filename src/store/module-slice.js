import { createSlice } from '@reduxjs/toolkit';

const moduleSlice = createSlice({
  name: 'sideBar',
  initialState: {
    processId: "",
    moduleId: "",
    activityId: "",
    functionPath: "",
    functionTittle: "",
    sidebardata: [],
    showsideBar: false,
    isMobileNavVisible: true, // controls mobile navbar
    isPopupOpen: false,   
  },
  reducers: {
    // ? Safe update: preserves previous values if not provided
    selectModuleId(state, action) {
      const payload = action.payload;
      state.processId = payload.processId ?? state.processId;
      state.moduleId = payload.moduleId ?? state.moduleId;
      state.activityId = payload.activityId ?? state.activityId;
      state.functionPath = payload.functionPath ?? state.functionPath;
      state.functionTittle = payload.functionTittle ?? state.functionTittle;
    },

    // ? Optional: update only activityId
    selectActivityId(state, action) {
      state.activityId = action.payload.activityId;
      state.isMobileNavVisible = true;
    },

    // Optional: update sidebardata
    setSideBarData(state, action) {
      state.sidebardata = action.payload;
    },

    // Optional: toggle sidebar visibility
    toggleSidebar(state) {
      state.showsideBar = !state.showsideBar;
    },
    setMobileNavVisible(state, action) {
      state.isMobileNavVisible = action.payload;
    },
    
    setPopupOpen(state, action) {
      state.isPopupOpen = action.payload;

      // automatically hide navbar on mobile when any popup opens
      if (action.payload) {
        state.isMobileNavVisible = false;
      } else {
        state.isMobileNavVisible = true; // show navbar again when popup closes
      }
    },
  },
});

export const moduleActions = moduleSlice.actions;
export default moduleSlice;

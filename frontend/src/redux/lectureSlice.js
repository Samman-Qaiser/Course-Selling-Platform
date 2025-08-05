import { createSlice } from "@reduxjs/toolkit";

const initialState={
    lectures:[]
}
const lectureSlice=createSlice({
      name:"lecture",
    initialState,
    reducers:{
        //actions
        getlectures:(state,action)=>{
             state.lectures=action.payload
        }
    }
})
export const {getlectures}=lectureSlice.actions
export default lectureSlice.reducer
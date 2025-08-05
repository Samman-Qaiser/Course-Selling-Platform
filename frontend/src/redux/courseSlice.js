import { createSlice } from "@reduxjs/toolkit";

const initialState={
    course:[],
    publishcourse:[],
    studentcourse:[]
}
const courseSlice=createSlice({
    name:"course",
    initialState,
    reducers:{
        //actions
        getCourse:(state,action)=>{
            state.course=action.payload
        },
        getPublishCourse:(state,action)=>{
            state.publishcourse=action.payload
        },
        getStudentCourse:(state,action)=>{
            state.studentcourse=action.payload
        }
    }
})
export const {getCourse,getPublishCourse,getStudentCourse}=courseSlice.actions
export default courseSlice.reducer
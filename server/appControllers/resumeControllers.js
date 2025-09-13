import { resume } from "../models/resumeSchema.js";
const defualtResumeData={
    profileInfo:{
        profileImg:null,
        previewUrl:"",
        fullName:"",
        designation:"", 
        summary:"",

    },
    contactInfo:{
        email:"",
        phone:"",
        location:"",
        linkedIn:"",
        github:"",
        website:"",
    },
    workExperience:[
        {
            company:"",
            role:"",
            startDate:"",
            endDate:"",
            description:""
        },
    ],
    education:[
        {
            degree:"",
            institution:"",
            startDate:"",
            endDate:"",
        },
    ],
    skills:[
        {
            name:"",
            progress:0
        },

    ],

    projects:[
        {
            title:"",
            description:"",
            github:"",
            liveDemo:"",
        },
    ],

    certifications:[
        {
            title:"",
            issuer:"",
            year:"",
        },
    ],

    languages:[
        {
            name:"",
            progress:0,
        },
    ],
    interests:[""],
}
export const getResumes=async(req,res)=>{
    try {

        const user=req.user;
        //console.log(user)
        const availableResumes=await resume.find({userId:user._id}).sort({updatedAt:-1});
        //console.log(Object.values(availableResumes))
        if(availableResumes){
            //const listOfResumes=Object.values(availableResumes);
           return res.status(200).json(availableResumes);
        }
        return res.status(200).json([]);
        
        
    } catch (error) {
        console.log(error.message)
        res.status(500).json({message:error.message});
    }
    
    

}

export const saveResume=async(req,res)=>{
    try {
        const {_id:id}=req.user;
        const {title:resumeTitle}=req.body;
        const newResume=new resume({userId:id,title:resumeTitle,...defualtResumeData});
        if(!newResume){
            return res.status(401).json({message:"Couldnot add resume"});
        }
        await newResume.save();
       // console.log(newResume);

        res.status(201).json({success:true,resume:newResume})


        
    } catch (error) {
        console.log(error.message)
        res.status(500).json({message:error.message});
        
    }
}

export const getResumeById=async(req,res)=>{
    try {
        const {id:resumeId}=req.params;
        //console.log(req.user._id)
        const resumeById=await resume.findOne({_id:resumeId,userId:req.user._id});
        //console.log(resumeById)
        if(!resumeById){
            return res.status(400).json({message:"Resume Doesnt exist"});
        }
        return res.status(200).json({success:true,resume:resumeById});
        
    } catch (error) {
        console.log(error.message);
        res.status(500).json({error:error.message})
        
    }
}

export const updateResume=async(req,res)=>{
    try {
        const {id:resumeId}=req.params;
        const {_id:userId}=req.user;
        //console.log(req.body);
        const userResume=await resume.findOne({_id:resumeId,userId});
        if(!userResume){
            return res.status(400).json({message:"Resume Doesnt exist"});
        }

        Object.assign(userResume,req.body); 
        const savedResume=await userResume.save();
        res.status(201).json(savedResume);
        
    } catch (error) {
        console.log(error.message);
        res.status(500).json({error:error.message})
        
    }
}

/*export const getResumeById=async(req,res)=>{
    try {
        
    } catch (error) {
        
    }
}
    */


export const deleteResume=async(req,res)=>{
    try {
        const {id:resumeId}=req.params;
        const {_id:userId}=req.user;

        const deleted=await resume.findOneAndDelete({_id:resumeId,userId});

        if(!deleted){
            return res.status(400).json({message:"Resume Doesnt exist"});

            
        }
        res.status(201).json({success:true,message:"Deletion Successfull"});

    } catch (error) {
        console.log(error.message);
        res.status(500).json({error:error.message})
        
    }
}

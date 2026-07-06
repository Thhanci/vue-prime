import axios from "../utils/request";
import path from "./path";
import querystring from "querystring";

const api={
    //成品详细地址
    getChengpin(){
        return axios.get(path.baseUrl+path.chengpin)
    },
    postMessage(){
        return axios.post(path.baseUrl+path.postMessage,{
          user_id: "iwen@qq.com",
          password: "iwen123",
          verification_code:"crfvw"
        }
    )
    }
}

export default api
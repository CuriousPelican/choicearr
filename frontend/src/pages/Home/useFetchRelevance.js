import {useEffect, useState} from 'react';
import axios from 'axios';



export function useFetchRelevance(userId){
 
  const [relevanceList, setRelevanceList] = useState();

  function fetchRelevance(){
    axios.get(`${import.meta.env.VITE_BACKEND_URL}/users/recommend/${userId}`).then(
      () => {
    
      axios
      .get(
        `${import.meta.env.VITE_BACKEND_URL}/users/get_relevance/${userId}`,
      )
      .then(
        (response) => {
          console.log(response.data.relevance,"pertinence après requête au backend");
          

          

          setRelevanceList(response.data.relevance);
          console.log(`relevanceList au backend ${relevanceList}`);
        }
      )
      .catch(
        (error) => console.log(error)
      );
    })
  }

  useEffect(fetchRelevance,[]);
  
  return {relevanceList, fetchRelevance};
}

export default useFetchRelevance;

import courseHubData from "../data/courseHubData.json";
import fullStackImage from "../images/fullstack.jpg";
import technicalCourseImage from "../images/infosection.png";
import angularCourseImage from "../images/angular-course.png";
import awsCourseImage from "../images/aws-cloud-course.png";
import digitalMarketingCourseImage from "../images/digital-marketing-course.png";
import javaCourseImage from "../images/java-full-stack-course.png";
import mernCourseImage from "../images/mern-full-stack-course.png";
import playwrightCourseImage from "../images/playwright-course.png";
import pythonCourseImage from "../images/python-full-stack-course.png";
import reactCourseImage from "../images/react-course.png";
import serviceNowCourseImage from "../images/servicenow-course.png";
import uiUxImage from "../images/ui-ux-course.png";

const courseImages = {
  1: mernCourseImage,
  2: uiUxImage,
  3: digitalMarketingCourseImage,
  4: awsCourseImage,
  13: angularCourseImage,
  14: reactCourseImage,
  15: fullStackImage,
  16: javaCourseImage,
  17: pythonCourseImage,
  18: playwrightCourseImage,
  19: serviceNowCourseImage,
  20: pythonCourseImage,
  21: javaCourseImage,
  22: fullStackImage,
  23: fullStackImage,
  24: technicalCourseImage,
  25: technicalCourseImage,
  26: digitalMarketingCourseImage,
};

export const toCourseSlug = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export function buildCourseCatalog(sourceCourses = []) {
  return courseHubData.courses.map((course) => {
    const source = sourceCourses.find((item) => item.id === course.id);
    return {
      ...source,
      ...course,
      img: courseImages[course.id] || source?.img,
      price: "",
      priceValue: undefined,
      originalPrice: "",
      emi: "Ask the course counsellor about current payment options.",
      seatsLeft: 0,
      rating: 0,
      reviews: 0,
      careers: [],
      testimonials: course.testimonials || [],
    };
  });
}
